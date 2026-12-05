function r(t){return!t||!t.startsWith("/")||t.startsWith("//")||t.startsWith("/\\")||/^\/(login|register)(\/|\?|#|$)/.test(t)?"/":t}export{r as a};
