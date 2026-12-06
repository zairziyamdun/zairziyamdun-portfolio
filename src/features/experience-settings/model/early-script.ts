import { THEME_STORAGE_KEY } from '@/features/theme-switch/model/constants'
import { EXPERIENCE_STORAGE_KEY } from './constants'

/**
 * Выполняется до первой отрисовки: ставит тему и флаги движения на <html>,
 * чтобы не было вспышки светлой темы и лишней анимации. Если раскрытия при
 * прокрутке не запустились за 2.5 с, скрытое содержимое показывается.
 */
export const earlyScript = `(function(){try{
var d=document.documentElement,m=window.matchMedia;
var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})||"system";
d.dataset.theme=t==="dark"||(t==="system"&&m("(prefers-color-scheme: dark)").matches)?"dark":"light";
var s=JSON.parse(localStorage.getItem(${JSON.stringify(EXPERIENCE_STORAGE_KEY)})||"null");
var f=s&&s.state&&s.state.configured?s.state.flags:null;
var motion=f?f.motion:!m("(prefers-reduced-motion: reduce)").matches;
d.dataset.motion=motion?"on":"off";
d.dataset.transitions=(f?f.transitions:motion)?"on":"off";
d.dataset.parallax=(f?f.parallax:motion)?"on":"off";
if(motion){d.dataset.revealReady="";setTimeout(function(){if(!("motionLive" in d.dataset))delete d.dataset.revealReady},2500)}
}catch(e){}})();`
