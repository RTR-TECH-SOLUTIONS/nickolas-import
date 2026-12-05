var l={exports:{}},u={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var c;function v(){if(c)return u;c=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function a(n,t,i){var o=null;if(i!==void 0&&(o=""+i),t.key!==void 0&&(o=""+t.key),"key"in t){i={};for(var s in t)s!=="key"&&(i[s]=t[s])}else i=t;return t=i.ref,{$$typeof:r,type:n,key:o,ref:t!==void 0?t:null,props:i}}return u.Fragment=e,u.jsx=a,u.jsxs=a,u}var d;function x(){return d||(d=1,l.exports=v()),l.exports}var m=x();function p(r){const[e,a]=r.toFixed(2).split(".");return[e.replace(/\B(?=(\d{3})+(?!\d))/g,"."),a]}function R(r){return r.toFixed(2).replace(".",",")+" lei"}function f(r){if(!r.startsWith("/"))return r;const e="/nickolas-import";return(e.endsWith("/")?e.slice(0,-1):e)+r}function j(r,e=440){return f(`/img/${r}-${e>=700?"l":"s"}.webp`)}function C(r,e,a){if(r===1)return`1 ${e}`;const n=r%100;return n===0||n>=20&&n<=99?`${r} de ${a}`:`${r} ${a}`}const E=["Alba","Arad","Argeș","Bacău","Bihor","Bistrița-Năsăud","Botoșani","Brașov","Brăila","București","Buzău","Caraș-Severin","Călărași","Cluj","Constanța","Covasna","Dâmbovița","Dolj","Galați","Giurgiu","Gorj","Harghita","Hunedoara","Ialomița","Iași","Ilfov","Maramureș","Mehedinți","Mureș","Neamț","Olt","Prahova","Satu Mare","Sălaj","Sibiu","Suceava","Teleorman","Timiș","Tulcea","Vaslui","Vâlcea","Vrancea"];function T(r){return r.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()}export{E as C,C as c,T as f,j as i,m as j,R as l,p,f as u};
