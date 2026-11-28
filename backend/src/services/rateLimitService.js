
const { createHash } = require('node:crypto');
const db = require('../database/sqlite');

const WINDOW = 60 * 60 * 1000;
const COOLDOWN = 60 * 1000;
const MAX_EMAIL = 3;
const MAX_IP = 30;

function allowEmail(kind, email, ip) {
    const now = Date.now();
    const hash = value =>
        createHash('sha256').update(value).digest('hex');

    const emailKey = hash(email);
    const ipKey = hash(ip || 'unknown');

    db.exec('BEGIN IMMEDIATE');

    try {
        const select = db.prepare(`
            SELECT COUNT(*) AS count, MAX(sent_at) AS latest
            FROM email_rate_limits
            WHERE kind = ? AND key_hash = ? AND sent_at > ?
        `);

        const emailLimit = select.get(kind + ':email', emailKey, now - WINDOW);
        const ipLimit = select.get(kind + ':ip', ipKey, now - WINDOW);

        const blocked =
            emailLimit.count >= MAX_EMAIL ||
            ipLimit.count >= MAX_IP ||
            (emailLimit.latest !== null &&
             now - emailLimit.latest < COOLDOWN);

        if (blocked) {
            db.exec('COMMIT');
            return false;
        }

        const insert = db.prepare(`
            INSERT INTO email_rate_limits
            (kind, key_hash, sent_at)
            VALUES (?, ?, ?)
        `);

        insert.run(kind + ':email', emailKey, now);
        insert.run(kind + ':ip', ipKey, now);

        db.prepare(`
            DELETE FROM email_rate_limits WHERE sent_at < ?
        `).run(now - WINDOW);

        db.exec('COMMIT');
        return true;

    } catch (error) {
        db.exec('ROLLBACK');
        throw error;
    }
}

module.exports = { allowEmail };
