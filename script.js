const form = document.getElementById("message-form");
const userInput = document.getElementById("user");
const messageInput = document.getElementById("message");
const colorInput = document.getElementById("color");
const chat = document.getElementById("chat");
const transparentBgInput = document.getElementById("transparent-bg");
const customBadgeInput = document.getElementById("custom-badge");
const downloadBtn = document.getElementById("download-btn");
const colorSwatches = document.querySelectorAll(".color-swatch");

function syncActiveSwatch() {
    if (!colorSwatches.length || !colorInput) return;
    const current = colorInput.value.toLowerCase();
    colorSwatches.forEach(function (btn) {
        const swatchColor = (btn.dataset.color || "").toLowerCase();
        if (swatchColor === current) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}

const BADGE_FILES = {
    broadcaster: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAACXBIWXMAACxLAAAsSwGlPZapAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAALxSURBVHgB7dxha1JRHMfx37mla9kDhRH6YGCvYHsQhLcn2Ruo5mrvIka1x+njVdjLMIryFdSD5giCfAcTNtCg2CXaHF6up3McF3RZ/3v13ju9+39AuKID9+V4jnqPCpzRzi7dEULcFxD31NU8LoamELLp9O1KrmO1hm8Q7sFeOp1OLSaeS4hNXGAGZPV3167csCxLXx8E0nGuLiY/qsNVMK153O0VdSRDX9MjBxxn2Oq10yYQ7Ww6b4jkHthf+rJfNAyRKIONpRcrQ81CK2Bj6ZVcfM9dl2D/ZID9FwcicCACByJwIAIHInAgAgciXPZz54Rp4srDDSTN27i0vIwoOfv76DUaOHq1jb46jornV9Kpp8/UZQuz4OjlC3XZRhQ8PcVmKY4W5eMhR5ChnkpLX75iFh2WHsDebSBM5AiapZFz1uKjDUxKz6fpt+/J+5GTdLJgYlYl1GLh/29MpJ5sqYXG2/9FBop6tfLDz2PzG8bla5mfR5OGccU20LRhXLELFFQYV2wCBR3GNfeBwgrjmvtAGQ+vZabB7+YJHIjAgQgciMCBCByIwIEIHIjAgQgciMCBCByIwIEIHIjAgQhzH+jX5uPBefuwzH2gkzc1/Lx1M7RQsXmKuaH06eje7g6CErs5SJ+rt0prgYWK7SQdVKjYr2LThiIDOQfR7ebyy8+kPBKq8RmQ3r6BQQayG8FNeEGzJxgRg1DrJRyur52GIpAbqBIFE5l34Z57mpRetZyQ9yvSI0gVj2o/oB96n6ITwWZOT5N0lJsmvYjy8fj6vpjesKQ3UCYK57AN+EBvA97BSa0W+r7EYfyFOgK/mydwIAIHInAgAgcicCACByJwIIIO1AIbSwBNQ0LWwcbqSx1Iyg9gY0kYFSPX+fFJjaLXYCNUk2qu02kNJumFBbsMIZtgrm/drl3RB4NAmZZlJZN2kUeS/qRaVo+7vbsjP/I2rJ3N5tX0VDaEXFE3n/fvmkXzUYxEyxGyLqSs6yln+KY/EvYPddUrJREAAAAASUVORK5CYII=",
    mod: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAACXBIWXMAACxLAAAsSwGlPZapAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAPPSURBVHgB7Zw9b9NAGMf/54QFJOjCwkIGFhZaYGIAmvYDpBVCzOUDQOED0IQJMaCUHfEBUCkdO1QpnRhADSyoCImwUYkhvAgJkdj4cWQ4jJM7v+TuieqflMZJo9b+9Xn+dz5XFojyBLMQ5QUItwaICg4CnteGEG04/QYW0ZG/Jf5srWMKcFbgimUcaEQTX3sNLKEbvAreIzn9cgvCm0HBoKK+uVWS5Aze8SunkPMXIWZwtLwSbPrVU4Fb+oCC/3FF1UG/VEdBPMJd8FtMTKMgHiFqTpE9I6mUMUHcPHUDzTMPkCfi6WgFDiaEyuGTqJ++A9NMhKCpQ1NoXdwKnk0zEYJW/MqpHKnABuwFUe4s+w9bsBZkK3dk2AqymTsybAXZzB0ZloJs544MO0EcckeGlSAuuSPDShCX3JFhI4hT7siwEMQtd2SsC+KYOzLWBXHMHRmrgrjmjow1QZxzR8aKIO65I2NFEPfckTEuiEvudH91cevNbeXnBNZKHgxBubM7/8p6a3V+fER1Zy54VmGsgrjkzur7hzi7dV5LDmHsso/t3KGWary9i6YvKAlGBNnOnSQtFSV1i9FBzxxTX7W2Pd9J2lJRUgmidqErnK1LWyMl2cydcJRa9h+0nZbEgkhOWBGBgBGSbOUOVQtVTdK8iSORIFlOyDBJtnIna0tF0Z4HxcmRoTKu7syj/eW1lflO2lFKhZYglZwQ2snFF1fw+Nwjo62VZZRSoSWI2ofaiOPJJbVU3a+cLEE8Cq0Morah9hnXTqQhr1FKRaJzMS6VNM6WipJoFONQSXmPUioSz4NsSTLVUlFSL3eYbDeTLRUl9bmYqUoy3VJRMq0HjVOSrZaKksuKYt7tZrOlouSyolg7UctNju2WipJ5wUz3NETFuM6lspJJUF5yOLVUlNQtlpccYunldZZyiNQrinkuo65fWNNavrVBphXFvFCtTNok84riKCh0aUTSmcdwlaQtKI0cWqdJMpnkKElLUFo5IZMsSSkoq5yQpJIW/MknB5SCBPQZJidEV5Lq55hEKYh2tKGxs7oHpZLESQ6hlUEqSUkPapgkbnII7VFsmKS0BxWVxFEOUcI1p6774e3Pz4NMmj1+OXid9aA+/dzH5v4m9r7v4d67++BIqvWgcFTj+BfPG6P/gjeJUAZ1UBCP57Ud/8sGCuIRggQ5z1AQj9NvOLja24YnVlHwL55o0v3MBvOgUq8O4bVRMMDzdn0nDdocCFpEF8KtFpUEL6ickjsXOEHcuSjdsiu4K5U3HdzLyw6Gpx5ex8/iDf+3bgSRI/Eb0eYiZ5kM9WMAAAAASUVORK5CYII=",
    vip: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAACXBIWXMAACxLAAAsSwGlPZapAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAMPSURBVHgB7Zw9j9MwGMf/Ng3cC7RlYqOtjoHtbmGnbJ2AD3IIiZUTrZiRDvFBoFOFQIJvQFcG1PIFUE6gA6kvJm4PqRw1ThzHdnrPT6raKEMe/2r9k7hPw3COUWVwF4w9YGD3k80mLgZDgA3FZNZroTNe3cH+fBjhdZ1HO88E8BgXGAZ+PJ/8SEQ9jJfbWMph0c6H5OMBCEkym07bUhKXW3LmgOSscsCjq9IJ2AiDJov4CMQ/CDFvc0S8C2I9ycmKJyG0D2It8kwuM4iyR02Tg/gvJEgDCdJAgjSQIA0kSAMJ0kCCNFRgkerhTVx/cRs++fbkM76/+gpbWJtBlcYWake34Jv60d6iFltYEcTrFdx4d2fx7ptFLe/t1WJFUE1+a81thEKlsY3a0z3YILcgmTvVwwZCo/qogWsW6solKJTcUWEjj4wFhZQ7KmzkkbGg0HJHRd48MhIUau6oyJNHmQWFnjsqTPMok6Ay5I4K0zzKJKgsuaPCJI9SCypb7qjImkepBJU1d1RkySOtoDLnjooseaQVVPbcUZE2j7SCRDzFpjI/0Y9NKyh+/gUnyWvTSDuuVCG9aZKyjCf1aX5TJGUdR6YLxbJLMqk/871YWSWZ1m10N182SXnqNV4PKoukvHXmWnINXZKN+nIv2ocqyVZdVn72CU2SzXqs/bIaiiTbdVhtXvAtqYjjW+/u8CWpqOMW0v7iWlKRxyusP8iVpKKPU2gDVdHFu/gSCu8wK2oQrmaokxY824NxmXHOehRtDcr1CcBpE2fewfm4hHDe5Wo6SF/XV17agLMO1ucVurc+6bSD9n374rWRXDf4EG6AvXfaqySEsjoQxF8RzssIaX0pmI6E+EyISF4hLb6xcfRWgFBC//bRQII0kCANJEiDFDQGoYANuRCiD0LBfJjMIPEGxFrEJdHjrWnnYzKLXoL4CwFx3PrVGS9Denqli8WDzogzPmH3Z09+WAhqoR2LyeU2zSQIOXPE7um9VrzykLdVRluDJmboMsH3k72+ni3k+vZnLDDrQ7C+jJzVHb8Bgbl9tUFZqdwAAAAASUVORK5CYII=",
    sub: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAACXBIWXMAACxLAAAsSwGlPZapAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAATrSURBVHgB7ZzPb9tkGMe/Thup28QSsUN6GEtAWidxaHpAq3YgYWiIUxn7A9YLg9smJDgykbIz0iBHdlr/gNGO04AB5bANDjQ9TAIkmsAOzWHIGVJblFDzft16S7u0duwnfl3PH6lqfrj1m0+e93n9Pn5tAzuoDN98zTDwtgGcBYwCngEsYFF93sWNdnumgnP17vcM50EFN7KpdPpj9fB9PNtc3RJl8oktiHKMdPo79WQCCXZEWe32aUpK8QVGTiLnCXSx1ZtgqOgpqCfLSHiKDcs6nTLSQxUk9ISDVcpAqoiEnnAkZw5Kcs+uGIVhRIDc+GG8+enLyBUzGMkOo/HDQ8xdqKHVWINuUtBMJn8A09+cQr58xJZD+Pi9n1+1xelGu6Dpr089FtPNSDZtR5VutArKl55HtnBg9/dVJOVLR6ATrYJKl8dctylfPg6daBPE3FMou0eH7ijSJqjsIXocJi8WoAstghg9xemjnrc/cXbU/hsdaBHUT/Q4TF56EToIXVC/0eNQPH+05+HAoAld0OSll+AHHhdNXgw/ikIVxA95YioHv5xUgsKOolAFUc5eB4Zu6IiiUAWVfCTnnZyMqyAm2SDR48Ao8pPk/TLQDp1VI1aueFj9Pij6zdu5KJPGSq2FdbON5tI/GBTGJ+mvLPiECZMNdSTw90hmePN54SDCZKX2CP8qWStLj9Cqr8FsrMKsrwaW5zmCOPMeVQUtfnhHRNgS9mK0uFk7yveY362bHTRVtJmNTXEsyDUW/oYXPEXQW9fGVb9/AXHi3ufLuPXhfdftXJN0SZUb4iaHcOripZTiKqh4Pn5yHLwMHK6CJIbmqMJDBjdcBdVVQosrHPnccBW0cOV3xJWFK7+5buMqqLHwEPPv1BA35i8s4df5put2nqYatdkHsZJEObXrf3na1vNcLC6S+pFD+pqs7ndJ/cohfc/m96skP3KIr3LHfpPkVw7xXQ/aL5KCyCGBCmZRlxRUDglcUaSkL1750S4pRAW2hW0KKoeIlFxZpJo9cycSktgGtoVtkkCsJh0VSZJyiGjR3vxzTcvZz+1tWIUkooJy489BN5ljsuUZUUEs3OsmN5GBJLIRNKF/0aVTvJdCuItFQNB4hAXxtJBuclGNINZ3dY9gg2iHmKAojGAOkos+xQRFoXs5SK5nFBOUL+td8N3NqOBQLyYom4/O+TPJ0VQuBwmMHpzHmfXgV/hko9bFJOTcqy6jOvYtZt+4o8oUDxAEjmRSZ4RFBAVZBsMzt9Xjt3Hrg/ubEdRYU4Wumv1aEFHHhEYymQjyMcRTzPUzd1XE3LWl7MQRxW38dDupKYdMBPUxSXU+OMXwrK0b3KY6dtsu7fYjysvCBC+IHHI2PSwCYPdhnvmp+oevohpLu/zhSlkvC0IbQosuRCKIDd/r23USMBcLBK048n+4JXK2RUpQoEWc3XBonbpW3HYNGPPMTdWdzAFdnMt9lj4a27Ys2N7nu3L7FBPkwEZnVE5qLrVCq087+2xtLdKURFxQ3NB+1XPUUYKsOhJ2YzFlWZhDwm4oQcCXSOjJxlB7JlXpTH1vWdZnSNiGBetqZf1c3U7SVqdT4W2pkGCjXPxiHerM8LEtiPfq4j27kkiCxcixDrVfr5hdN3nrpjJyo2D8N1SBlSoahrZ7C4V8bGbV1Q7nOGAx5XS/8z8Dd+Hx0tFwIwAAAABJRU5ErkJggg==",
    founder: "data:image/png;base64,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",
    prime: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAABGdBTUEAALGPC/xhBQAABJdJREFUeAHtnE1ME1EQgGcXSvkpgvxYKbRgFFCjRIxGjP9GEX/wpDe9oQcSTDyoiQnqwRgJFzxo5GD0Agf14EGjMWpMjMYYb/6gGPVk/LmoJIQEsHVmyyKWZ6ezVtzSNwnZ9s37mflm3tvta3kG2HLu9RqA8CEwYBlEImV2cVpdDeMjROApgNkJrbUPyHfDAnCu7yi+Oolgou/TiorKWSOMpe3QuuCUAdHMuQ8QMVVV07eMIJnrEQpOKw1HkQeUMOFDprXmKNS6CAngemym7YKcSAbgzUqvOwwoDUgDYggwap1BGhBDgFHrDNKAGAKMWmeQBsQQYNQ6gzQghgCj1hmkATEEGLWrMqgwywRfprs2NV0DKN9jwq0dIbi+PQg5Ge6B5ApAuZg117cFYYU/B9YF8uDa1grwmu6A9N8BEYhrTRWwNpA7vho0Bn1wZUs5YFL9dxGb0FzpS5rRBOAqgtiMQGKluSofejaVQzJnmxPbxYAuN6JDFXmx/ojfk+O9CGAHgviT7J47Ay5uCIDYSEWHBKdnU0ChiV8kHtuLnllToiwnfs9xtDTopY0B2IUAONlbWwDn180e+wKPq63WU0BpymY5SEcxIDIhF+fGje0haMBFVSq09Hajw3tqChJuum/hTOha5U+4/sSKazGQFFBvhiNX5dkbGRvdh5Bu4i15aUn2RHvY12dW+6EFHZbKgboiON1QKmpGAaRAUkCdivOWOGKhNwNuNwdhUZE3ofE7GmZB2+KihOqqKh2pL4Hjy0pUqkllFDgKIAXSFsPBRP3V2u6FuUbsFBqrV5ydCXeaQ1BTkBW35Ql07HB9cdw6iShPLC+Fw0viQ6aAUeAogH8rYkCqAf25mXBvZwjm5HtUasuh4+hYsqRjpR/aFqmnKQWKAkaBixUnj55iQDEJNG5Duc9jQQrm/W4YOUIOJVustWxB4W/dUoAoUBSwZIkYULyBq2Zkwd2dlTA7J5raLegAOfIvxDCM6N2wOvqoQIEhOBSoZIoYdewaFGtMdSGmOELqfvEVuhAOOfKvxMS+6XkqH3cBDtYVAwUonjgxBX8f9PJPs0Y51vD++eBx8MCl7GyKC0fDEfB0vxKNKp5iIpoiU9xZWQzInW4kZpWTyS4GFMFfOaaTiAGlMhwni7QYEHcXS2WAKtvFgFSdTOcyMaBUXoGmZJGeztmi8k2eQamcQioCTJkYENOfq9VOPvaIAaVZAsm3XAdH6P88UlPos5hUxBn0dmBYOoZr6n8YHBXb4gDQiHgQtzR47yC4YkBnn391i79iOy70fRO3EQN6/HkI2p98gZEf8vksti6JDXr7v0PvmwFxj+INM3sE2hxvCuXBPLyWZv/9twd2v8m8fhsOwzucVo8+DcFD/HMi4i1Xe5D+78PQ/yx1F2zbD+4qnmJch9NNrwExEdWANCCGAKPWGaQBMQQYtc4gDYghwKh1BmlADAFGrTNIA2IIMGqdQRoQQ4BR4/E4eCyVFjUBZIPH49CZXVqUBJANrkF4oBlYZ3Yp66RvoXVEV6dpnfZmGMc0pImpYB/yVvvg1w8e9DGBmCOTjwn8CZJQ0AsWl0/gAAAAAElFTkSuQmCC",
    verified: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAACXBIWXMAACxLAAAsSwGlPZapAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAPfSURBVHgB7Zw/TxRBGId/sxhsxFhoLKQgWGEhdCRWYAKxk9ZE/QzyCYRPAFSWFvoBtDNiIpWJlScmboVSSKKhMcFGkF3nPRiynLfuvO/szNyGfZIjd7kL7DzMs3t3+0ehh5U7+UxyiAUo3NUPx3A26KgcncMhLC++UtvFJ5S5szKTXxoaxuMceIQzjBayerivRW2on8ePj+Qkw3ir706hhehk+5glSQk9opmDVk6RqWMnUHqdM5Zk+IqWf8gyzCbJHyyhpT8KC4n+MYmWviR6S06C2nVPOWPnMABcuwmM6nk8MQf8/gWk68DWO2DvB6Kj1ubzHBEoSrl4tf9rdrfiywoqyEZKGbFkeRfkIqWMkLK8CPIhpQzfsmoTFFJKGT5kOQkaBCll1CVLLOjKOHDvCRrB04dySQmETMyjMdxwWFaxoPFbaAy0KpAiEkR5Ddo653+MakEjwuUVCWpSXgZpZiJBTcrLIM2MLahpeRmkmbEFNTEvgyQztqAm5mWQZMYSFDuv98/17RnESDJjCYqZl5HjKombGUtQrLx6pbhI4mZmLShWXmUypJK4mVkLipFXlQSpJE5m1oJC52U7eIkkTmZWglzz4g7CdUVcBSczK0EueXG3Plw50/f17QHY2GZmJUiaF3frE0oOYZtZpSBpXtytT0g5hG1mlYIkeXFnSmg5BpvMKnc9c/PirGu6qDhyCJvMKgUp+ONEkiV1yiHOX6h+TWVin1+DRd2D8Pl7U4uxVQr6tgk2dQ/Gl3TaZ1ZFpaCdTdk+pboG5UvO7he7cVm9D+JmZnAdnC85RGo5JitBkswM0kH6lEPY5EVYCZJmZuAO1rcc27wI60/z0swMtoP2LYdIGWOxFuSSmaFq8CHkELZ5EdaCXDMzlEkIJYeTF8H6Tto1M0OvjFByiJQ5BtZhwJTZNOqBpHTJw8khOHkRLEEms5Gavrw/kRQIbl4Ee89qXZnFIBUsO1tQHVuzWHDzItiC6tqahUaSFyE6PqiJmaXCZRYJamJmkrwIkaCmZSbNixAf5dqkzFKHZRULakxmuTwvwulUhMvX9a6TuaM9HwN13KIe0c5H/U/8pGf6eqRTEXoZBFldKZvuUop4OR0qpCwfUop4P6HOhyzfUooEPSXTRVZIKUWindRrIyuWlCLRBBUpytr7Hl9KkYEQNMjQG8VttJTRSbIcL9HSl1xpQfpd5wu09EULWk4W36gNPYvW0HIK7WSVrmd29GH1AEt6JnXQYvignSzTna4gulZXdoDZdiYhp5mT7eP2qYu8FaFLdiHDksoxqeJfWyjIWxD9R7Zz2ljpG61yis/9Bdyd0nkvSuEGAAAAAElFTkSuQmCC"
};

let customBadgeDataUrl = null;

function getSelectedBadges() {
    const checked = document.querySelectorAll('input[name="badge"]:checked');
    const badges = [];

    checked.forEach(function (input) {
        if (BADGE_FILES[input.value]) {
            badges.push(BADGE_FILES[input.value]);
        }
    });

    if (customBadgeDataUrl) {
        badges.push(customBadgeDataUrl);
    }

    return badges;
}

function getMessageData() {
    return {
        username: userInput.value.trim() || userInput.placeholder || "Usuario",
        text: messageInput.value.trim() || messageInput.placeholder || "Hola Twitch!",
        color: colorInput.value || "#9146FF",
        transparent: transparentBgInput ? transparentBgInput.checked : false,
        badges: getSelectedBadges()
    };
}

function renderPreview() {
    const data = getMessageData();

    chat.innerHTML = "";
    chat.style.display = "inline-flex";
    chat.style.alignItems = "center";
    chat.style.flexWrap = "wrap";
    chat.style.gap = "0px";
    chat.style.lineHeight = "1.4";
    chat.style.maxWidth = "100%";
    chat.style.wordBreak = "break-word";
    chat.style.padding = "10px 14px";
    chat.style.fontFamily = '"Inter", Arial, sans-serif';
    chat.style.fontSize = "14px";

    if (data.transparent) {
        chat.style.backgroundColor = "transparent";
        chat.style.backgroundImage =
            "linear-gradient(45deg, #2a2a2e 25%, transparent 25%), " +
            "linear-gradient(-45deg, #2a2a2e 25%, transparent 25%), " +
            "linear-gradient(45deg, transparent 75%, #2a2a2e 75%), " +
            "linear-gradient(-45deg, transparent 75%, #2a2a2e 75%)";
        chat.style.backgroundSize = "16px 16px";
        chat.style.backgroundPosition = "0 0, 0 8px, 8px -8px, -8px 0";
    } else {
        chat.style.backgroundImage = "none";
        chat.style.backgroundColor = "#18181b";
    }

    const line = document.createElement("div");
    line.style.display = "inline";

    data.badges.forEach(function (src) {
        const img = document.createElement("img");
        img.src = src;
        img.width = 18;
        img.height = 18;
        img.alt = "badge";
        img.style.width = "18px";
        img.style.height = "18px";
        img.style.marginRight = "4px";
        img.style.verticalAlign = "text-bottom";
        img.style.borderRadius = "2px";
        img.style.objectFit = "contain";
        line.appendChild(img);
    });

    const userSpan = document.createElement("span");
    userSpan.textContent = data.username;
    userSpan.style.color = data.color;
    userSpan.style.fontWeight = "700";

    const colonSpan = document.createElement("span");
    colonSpan.textContent = ": ";
    colonSpan.style.color = "#efeff1";
    colonSpan.style.fontWeight = "400";

    const textSpan = document.createElement("span");
    textSpan.textContent = data.text;
    textSpan.style.color = "#efeff1";
    textSpan.style.fontWeight = "400";

    line.appendChild(userSpan);
    line.appendChild(colonSpan);
    line.appendChild(textSpan);
    chat.appendChild(line);
}

function loadImage(src) {
    return new Promise(function (resolve, reject) {
        const img = new Image();
        img.onload = function () {
            resolve(img);
        };
        img.onerror = reject;
        img.src = src;
    });
}

async function downloadAsPng() {
    if (!userInput.value.trim() || !messageInput.value.trim()) {
    alert(translations[currentLang].emptyAlert);
    return;
}
    if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
    }

    const data = getMessageData();
    const scale = 3;
    const fontSize = 18;
    const lineHeight = 26;
    const padX = 16;
    const padY = 12;
    const badgeSize = 20;
    const badgeGap = 5;
    const maxLineWidth = 560;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const fontRegular = `400 ${fontSize}px "Inter", Arial, sans-serif`;
    const fontBold = `700 ${fontSize}px "Inter", Arial, sans-serif`;

    const badgesWidth = data.badges.length > 0
        ? data.badges.length * (badgeSize + badgeGap) + 2
        : 0;

    ctx.font = fontBold;
    const userWidth = ctx.measureText(data.username).width;

    ctx.font = fontRegular;
    const colonWidth = ctx.measureText(": ").width;

    const prefixWidth = badgesWidth + userWidth + colonWidth;

    const words = data.text.split(" ");
    const lines = [];
    let currentLine = "";
    let isFirstLine = true;

    for (let i = 0; i < words.length; i++) {
        const testLine = currentLine ? currentLine + " " + words[i] : words[i];
        const availableWidth = isFirstLine ? maxLineWidth - prefixWidth : maxLineWidth;

        if (ctx.measureText(testLine).width > Math.max(availableWidth, 80) && currentLine) {
            lines.push(currentLine);
            currentLine = words[i];
            isFirstLine = false;
        } else {
            currentLine = testLine;
        }
    }
    if (currentLine) {
        lines.push(currentLine);
    }

    let widestLine = 0;
    lines.forEach(function (line, index) {
        const w = ctx.measureText(line).width + (index === 0 ? prefixWidth : 0);
        if (w > widestLine) widestLine = w;
    });

    const logicalWidth = Math.ceil(widestLine + padX * 2);
    const logicalHeight = Math.ceil(lines.length * lineHeight + padY * 2);

    canvas.width = logicalWidth * scale;
    canvas.height = logicalHeight * scale;
    ctx.scale(scale, scale);

    if (!data.transparent) {
        ctx.fillStyle = "#18181b";
        ctx.fillRect(0, 0, logicalWidth, logicalHeight);
    }

    let x = padX;
    const firstBaselineY = padY + lineHeight / 2 + fontSize * 0.35;
    const badgeY = padY + (lineHeight - badgeSize) / 2;

    const loadedBadges = await Promise.all(
        data.badges.map(function (src) {
            return loadImage(src).catch(function () { return null; });
        })
    );

    loadedBadges.forEach(function (img) {
        if (!img) return;
        ctx.drawImage(img, x, badgeY, badgeSize, badgeSize);
        x += badgeSize + badgeGap;
    });

    if (loadedBadges.length > 0) x += 2;

    ctx.font = fontBold;
    ctx.fillStyle = data.color;
    ctx.fillText(data.username, x, firstBaselineY);
    x += userWidth;

    ctx.font = fontRegular;
    ctx.fillStyle = "#efeff1";
    ctx.fillText(": ", x, firstBaselineY);
    x += colonWidth;

    lines.forEach(function (line, index) {
        const drawX = index === 0 ? x : padX;
        const drawY = firstBaselineY + index * lineHeight;
        ctx.fillText(line, drawX, drawY);
    });

    const safeName = data.username.replace(/[^a-zA-Z0-9_-]/g, "") || "twitch";
    const link = document.createElement("a");
    link.download = `${safeName}-mensaje.png`;
    link.href = canvas.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert(translations[currentLang].downloaded);
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    renderPreview();
});

form.addEventListener("reset", function () {
    customBadgeDataUrl = null;
    setTimeout(function () {
        syncActiveSwatch();
        renderPreview();
    }, 0);
});

[userInput, messageInput, colorInput].forEach(function (el) {
    if (el) el.addEventListener("input", function () {
        if (el === colorInput) syncActiveSwatch();
        renderPreview();
    });
});

colorSwatches.forEach(function (btn) {
    btn.addEventListener("click", function () {
        colorInput.value = btn.dataset.color;
        syncActiveSwatch();
        renderPreview();
    });
});

if (transparentBgInput) {
    transparentBgInput.addEventListener("change", renderPreview);
}

document.querySelectorAll('input[name="badge"]').forEach(function (el) {
    el.addEventListener("change", renderPreview);
});

if (customBadgeInput) {
    customBadgeInput.addEventListener("change", function (event) {
        const file = event.target.files[0];
        if (!file) {
            customBadgeDataUrl = null;
            renderPreview();
            return;
        }
        const reader = new FileReader();
        reader.onload = function (e) {
            customBadgeDataUrl = e.target.result;
            renderPreview();
        };
        reader.readAsDataURL(file);
    });
}

if (downloadBtn) {
    downloadBtn.addEventListener("click", downloadAsPng);
}

const translations = {
    es: {
        pageTitle: "Generador de Mensajes de Twitch Gratis (PNG Transparente) | Twitch Message Generator",
        metaDescription: "Crea y descarga mensajes de Twitch realistas gratis en PNG transparente (3x) sin marca de agua. Elige colores hexadecimales e insignias oficiales o personalizadas. Ideal para miniaturas, memes, OBS, CapCut y TikTok.",
        title: 'Generador de Mensajes de <span style="color: #9146ff;">Twitch</span>',
        by: "Por CactusSCP",
        userLabel: "Usuario: ",
        messageLabel: "Mensaje: ",
        colorLabel: "Color del Usuario:",
        moreColors: "Más colores",
        badgesLabel: "Insignias:",
        verified: "Verificado",
        customBadgeLabel: "Insignia personalizada (opcional):",
        transparentBg: "Sin fondo (PNG transparente)",
        downloadBtn: "Descargar PNG",
        resetBtn: "Reiniciar",
        preview: "Vista previa",
        downloaded: "¡Imagen descargada!",
        emptyAlert: "Escribe un usuario y un mensaje antes de descargar.",
        altBroadcaster: "Insignia de Broadcaster de Twitch",
        altMod: "Insignia de Moderador (Mod) de Twitch",
        altVip: "Insignia de VIP de Twitch",
        altSub: "Insignia de Suscriptor (Sub) de Twitch",
        altFounder: "Insignia de Founder de Twitch",
        altPrime: "Insignia de Prime Gaming de Twitch",
        altVerified: "Insignia de Verificado de Twitch",
        footerSeo: "Generador gratuito de mensajes y chat falso de Twitch con exportación en PNG transparente de alta calidad, colores hexadecimales e insignias oficiales o personalizadas."
    },
    en: {
        pageTitle: "Free Twitch Message Generator (Transparent PNG) | Fake Twitch Chat Maker",
        metaDescription: "Create and download realistic Twitch chat messages for free as high-resolution transparent PNG (3x) with no watermark. Pick hex colors and official or custom badges for thumbnails, memes, OBS, CapCut, and TikTok.",
        title: '<span style="color: #9146ff;">Twitch</span> Message Generator',
        by: "By CactusSCP",
        userLabel: "Username: ",
        messageLabel: "Message: ",
        colorLabel: "Username Color:",
        moreColors: "More colors",
        badgesLabel: "Badges:",
        verified: "Verified",
        customBadgeLabel: "Custom badge (optional):",
        transparentBg: "No background (transparent PNG)",
        downloadBtn: "Download PNG",
        resetBtn: "Reset",
        preview: "Preview",
        downloaded: "Image downloaded!",
        emptyAlert: "Please enter a username and a message before downloading.",
        altBroadcaster: "Twitch Broadcaster badge",
        altMod: "Twitch Moderator (Mod) badge",
        altVip: "Twitch VIP badge",
        altSub: "Twitch Subscriber (Sub) badge",
        altFounder: "Twitch Founder badge",
        altPrime: "Twitch Prime Gaming badge",
        altVerified: "Twitch Verified badge",
        footerSeo: "Free Twitch message and fake chat generator with high-resolution transparent PNG export, hex colors, and official or custom badges."
    }
};

const langButtons = document.querySelectorAll("[data-lang]");
const urlParams = new URLSearchParams(window.location.search);
const paramLang = urlParams.get("lang");
let currentLang = (paramLang && translations[paramLang])
    ? paramLang
    : (localStorage.getItem("lang") || (navigator.language.startsWith("es") ? "es" : "en"));

function updateMetaTag(selector, value) {
    const tag = document.querySelector(selector);
    if (tag && value) tag.setAttribute("content", value);
}

function setLanguage(lang, updateUrl) {
    currentLang = translations[lang] ? lang : "es";
    const dict = translations[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    updateMetaTag('meta[name="description"]', dict.metaDescription);
    updateMetaTag('meta[property="og:title"]', dict.pageTitle);
    updateMetaTag('meta[property="og:description"]', dict.metaDescription);
    updateMetaTag('meta[name="twitter:title"]', dict.pageTitle);
    updateMetaTag('meta[name="twitter:description"]', dict.metaDescription);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
        const key = el.dataset.i18n;
        if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
        const key = el.dataset.i18nTitle;
        if (dict[key]) el.title = dict[key];
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
        const key = el.dataset.i18nAlt;
        if (dict[key]) el.alt = dict[key];
    });

    langButtons.forEach(function (btn) {
        btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });

    localStorage.setItem("lang", currentLang);

    if (updateUrl && window.history && window.history.replaceState) {
        const newUrl = new URL(window.location.href);
        newUrl.searchParams.set("lang", currentLang);
        window.history.replaceState({}, "", newUrl.toString());
    }
}

langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        setLanguage(btn.dataset.lang, true);
    });
});

setLanguage(currentLang, false);
syncActiveSwatch();
renderPreview();
