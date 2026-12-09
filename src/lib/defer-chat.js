/**
 * Swap the captured Zendesk chat for the WizPack chat, deferred to first
 * interaction or idle.
 *
 * The captured markup bootstraps it from an inline script at the very top of
 * <head>, so on every page the chat bundle competes with the stylesheet and
 * the LCP image for bandwidth before anything has painted. It is a support
 * widget: nobody needs it in the first second, and most visitors never open it.
 *
 * The replacement loads the WizPack widget for this site, and runs it
 * on the first scroll, pointerdown, keydown or touch — or five seconds after
 * the load event, whichever comes first. The widget still appears on
 * its own for anyone who waits, and appears immediately for anyone who reaches
 * for it.
 *
 * The site's own WhatsApp button is left alone: it is first-party, it is the
 * visible contact affordance on mobile, and deferring it would be visible.
 */
const ZENDESK = /<!--Start of Zendesk Chat Script-->[\s\S]*?<!--End of Zendesk Chat Script-->/;

const DEFERRED = `<!-- Live chat, deferred to first interaction or idle -->
<script type="text/javascript">
(function () {
  var started = false;
  function boot() {
    if (started) return;
    started = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://app.wizpack.work/widget.js?siteId=thetubepackaging-com';
    (document.body || document.documentElement).appendChild(s);
  }
  var events = ['pointerdown', 'keydown', 'touchstart', 'scroll'];
  events.forEach(function (e) {
    window.addEventListener(e, boot, { once: true, passive: true });
  });
  // Not requestIdleCallback: on a fast connection the browser is idle within a
  // few hundred milliseconds of load, so it fired straight back into the
  // critical path and the deferral bought nothing. A plain delay measured from
  // the load event is what actually keeps it out of the way.
  var delay = function () { setTimeout(boot, 5000); };
  if (document.readyState === 'complete') delay();
  else window.addEventListener('load', delay, { once: true });
}());
</script>
<!-- End live chat -->`;

export function deferChat(head) {
  if (!head) return head;
  return head.replace(ZENDESK, DEFERRED);
}
