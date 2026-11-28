// Round the tick spacing upward to 1, 2, or 5 times a power of ten.
export function niceAxis(maximum){
 const span=Math.max(maximum,1e-6)*1.1,raw=span/5,power=10**Math.floor(Math.log10(raw)),fraction=raw/power;
 const step=(fraction<=1?1:fraction<=2?2:fraction<=5?5:10)*power;
 const count=Math.ceil(span/step-1e-10),max=count*step;
 const decimals=Math.max(0,-Math.floor(Math.log10(step)+1e-10));
 return{max,step,ticks:Array.from({length:count+1},(_,i)=>i*step),format:value=>value.toFixed(Math.min(12,decimals))};
}
