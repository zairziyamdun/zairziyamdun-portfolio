import { THEME_STORAGE_KEY } from '@/features/theme-switch/model/constants'
import { EXPERIENCE_STORAGE_KEY } from './constants'
import { MOTION_ENABLED } from './experience'

/**
 * Выполняется до первой отрисовки: ставит тему и флаги движения на <html>,
 * чтобы не было вспышки светлой темы и лишней анимации. data-motion-pending
 * держит обложку до её сборки и снимается сам через 2,5 с, если скрипт
 * сцен так и не запустился.
 */
export const earlyScript = `(function(){try{
var d=document.documentElement,m=window.matchMedia;
var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})||"system";
d.dataset.theme=t==="dark"||(t==="system"&&m("(prefers-color-scheme: dark)").matches)?"dark":"light";
var s=JSON.parse(localStorage.getItem(${JSON.stringify(EXPERIENCE_STORAGE_KEY)})||"null");
var f=s&&s.state&&s.state.configured?s.state.flags:null;
var motion=${JSON.stringify(MOTION_ENABLED)}&&(f?f.motion:!m("(prefers-reduced-motion: reduce)").matches);
d.dataset.motion=motion?"on":"off";
if(motion){d.dataset.motionPending="";setTimeout(function(){delete d.dataset.motionPending},2500);}
d.dataset.transitions=${JSON.stringify(MOTION_ENABLED)}&&(f?f.transitions:motion)?"on":"off";
}catch(e){}})();`
