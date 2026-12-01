/** Errors, made safe to print.
 *
 *  grammY attaches the whole API payload to its errors, so console.error(err)
 *  would write a customer's message or phone number — or, for setWebhook, the
 *  webhook secret — into Render's logs. The stack says what failed and where
 *  without any of that. */

/** @returns {string} */
export function errorForLog(err) {
  return err instanceof Error ? (err.stack ?? err.message) : 'unknown error';
}
