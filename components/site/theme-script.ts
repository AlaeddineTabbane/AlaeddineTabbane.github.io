/**
 * Inline script that runs before the first paint. It picks the saved theme, or
 * the system one, and the saved colour palette. It also switches the entrance animations on (`data-motion`),
 * unless the visitor asked their device for less motion. If the page script
 * never starts, the flag is removed so that no content stays hidden.
 */
export const THEME_SCRIPT =
  "(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t;var p=localStorage.getItem('palette');if(p&&/^[a-z]+$/.test(p))d.dataset.palette=p}catch(e){}try{if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-motion','');setTimeout(function(){if(!window.__motion)d.removeAttribute('data-motion')},4000)}}catch(e){}})()";
