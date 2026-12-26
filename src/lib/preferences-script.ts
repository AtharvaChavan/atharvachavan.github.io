/**
 * Runs before first paint. The attributes on <html> are the source of truth
 * for both CSS and React, so there is no flash and no hydration mismatch.
 */
export const preferencesScript = `(function(){var d=document.documentElement;try{
if(localStorage.getItem("theme")==="light")d.dataset.theme="light";
if(localStorage.getItem("motion")==="off")d.dataset.motion="off";
}catch(e){}})()`;
