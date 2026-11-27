{
    function carga(){
        calcular()
        rgbToMono()

        if (bright.checked == true){
            monocromaticoBright(rojo, verde, azul, "1")
            monocromaticoBright(in1, in2, in3, "2")
        }else if (dark.checked == true){
            monocromaticoDark(rojo, verde, azul, "1")
            monocromaticoDark(in1, in2, in3, "2")
        }else{
            monocromaticoFull(rojo, verde, azul, "1")
            monocromaticoFull(in1, in2, in3, "2")
        }
    }
}


{
    // This function alongside checknum(x, y) its used to set the value
    // of both the slide bars and the number box alongside them
    function actualizarnumero(x, y){
        if (x.value === "") return;
        y.value = x.value
        carga()
    }

    // This function is used to calculate the conversion to hexadecimal
    // and to calculate the inverted color
    function calcular(){
        codigo1.value = "RGB(" + rojo.value + ", " + verde.value + ", " + azul.value + ")"
        panel1.style.background = codigo1.value

        // we transform the decimal numbers to hexadecimal, eacg one its only 2 hexadecimal characters
        numrojohex.value=(1*numrojo.value).toString(16).padStart(2, "0")
        numverdehex.value=(1*numverde.value).toString(16).padStart(2, "0")
        numazulhex.value=(1*numazul.value).toString(16).padStart(2, "0")

        codigo2.value = "#" + numrojohex.value + numverdehex.value + numazulhex.value

        rojo.style.accentColor = codigo2.value
        verde.style.accentColor = codigo2.value
        azul.style.accentColor = codigo2.value

        // we calculate the distance to the half 255, since its noy
        // an integer, we have to intercalate between 127 and 128 depending
        // on if its before of after those 2
        //
        // Knowing the distance, we can invert the value easily
        // like the absolute of a number, but instead of the distance to 0
        // the distance to the half of 255
        if (rojo.value*1 <= 128) {
            in1.value = rojo.value*1 + ((128 - rojo.value*1)*2)-1
        }else{
            in1.value = 128 - (rojo.value*1 - 127)
        }

        if (verde.value*1 <= 128) {
            in2.value = verde.value*1 + ((128 - verde.value*1)*2)-1
        }else{
            in2.value = 128 - (verde.value*1 - 127)
        }

        if (azul.value*1 <= 128) {
            in3.value = azul.value*1 + ((128 - azul.value*1)*2)-1
        }else{
            in3.value = 128 - (azul.value*1 - 127)
        }

        panel2.style.background = "RGB(" + in1.value + ", " + in2.value + ", " + in3.value + ")"

        // we calculate the hexadecimal value of the inverted color
        innumrojohex=(1*in1.value).toString(16).padStart(2, "0")
        innumverdehex=(1*in2.value).toString(16).padStart(2, "0")
        innumazulhex=(1*in3.value).toString(16).padStart(2, "0")

        codigo3.value = "RGB(" + in1.value + ", " + in2.value + ", " + in3.value + ")"
        codigo4.value = "#" + innumrojohex + innumverdehex + innumazulhex
    }

    // This function checks if the inputed number is either above 255
    // Or below 0
    // if so, it its replaced with either of those
    function checknum(x, y){
        if (Number(x.value) < Number(x.min) || x.value === ""){
            x.value = Number(x.min)
        }else if (Number(x.value) > Number(x.max)){
            x.value = Number(x.max)
        }

        actualizarnumero(x, y)
    }
}


{
    // This function is used to gradually transform a color to its 
    // grayscale value
    function rgbToMono(){
        greyscale_1.style.background = codigo1.value

        r = Number(rojo.value)
        g = Number(verde.value)
        b = Number(azul.value)
        media = Math.floor((r + g + b) / 3)

        rdiv = r - media
        gdiv = g - media
        bdiv = b - media

        // we divide the divisor of the rgb value by the number of steps we want
        // in my case, 4 steps
        rexpo = Math.floor(rdiv / 4)
        gexpo = Math.floor(gdiv / 4)
        bexpo = Math.floor(bdiv / 4)

        // for every step, we substract the rgb value by the rgb exponent
        greyscale_2.style.background = "RGB(" + (r - rexpo*1) + "," + (g - gexpo*1) + "," + (b - bexpo*1) + ")"
        greyscale_3.style.background = "RGB(" + (r - rexpo*2) + "," + (g - gexpo*2) + "," + (b - bexpo*2) + ")"
        greyscale_4.style.background = "RGB(" + (r - rexpo*3) + "," + (g - gexpo*3) + "," + (b - bexpo*3) + ")"
        greyscale_5.style.background = "RGB(" + (r - rexpo*4) + "," + (g - gexpo*4) + "," + (b - bexpo*4) + ")"
    }

    // This function its used to calculate a monochromatic palette of
    // the inputed color from the color itself, to the second more bright color (the last one its pure white)
    function monocromaticoBright(x, y, z, a){
        document.getElementById("monocroma_1_" + a).style.background = "RGB(" + x.value + "," + y.value + "," + z.value + ")"

        r = Number(x.value)
        g = Number(y.value)
        b = Number(z.value)
        
        // we make the RGB values go from 0 to 1 instead of 0 to 255
        rrange = r/255
        grange = g/255
        brange = b/255

        // we calculate the largest and tiniest value of the range
        // In order to make the palette, since RGB mixes the brightness of the color
        // in the 3 values, we will transform RGB to HSL
        // That way, we can change the brightness (l, luminosity) at our needs
        maxnum = Math.max(rrange, grange, brange)
        minnum = Math.min(rrange, grange, brange)
        diferencia = maxnum - minnum    // difference from from the biggest value to the tiniest

        l = (maxnum + minnum) / 2


        // we calculate the saturation, if the difference between the biggest value and the tinies its 0
        // aka all 3 RGB values are the same
        // saturation its equal to 0
        // to avoid dividing 0/0 later, we also set the hue to 0
        //
        // If the difference its not 0, then the closer the luminosity gets to 0.5, the closer s gets to 1
        // the furthest luminosity its from 0.5, either being closer to 0 or to 1
        // the closer s gets to 0
        //
        // This means, the closer the luminosity gets to 0.5, the more color there is
        // the furthest it is, then there is less color and more black or white 
        if (diferencia === 0){
            s = diferencia
            h = 0
        }else{
            s = diferencia / (1 - Math.abs((l * 2) - 1))

            if (maxnum === rrange){
                h = 60 * ((grange - brange) / diferencia)
                if (h < 0) h = h + 360        // Imagine the colors to be in a circle which is divided in 3 sectors, red green and blue respectively
            }else if (maxnum === grange){                               // This piece of codes tells us 2 things, which sector of the circle the inputed color is
                h = 60 * (((brange - rrange) / diferencia) + 2)         // And in which direction it is deviating
            }else{                                                      // 
                h = 60 * (((rrange - grange) / diferencia) + 4)         //
            }
        }

        // This is also for the step size, we do 5 instead of 4 this time because the last
        // step its always white,
        lfactor = ((l*100)/5)

        document.getElementById("monocroma_2_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)+(lfactor * 1)) + "%)"
        document.getElementById("monocroma_3_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)+(lfactor * 2)) + "%)" 
        document.getElementById("monocroma_4_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)+(lfactor * 3)) + "%)"
        document.getElementById("monocroma_5_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)+(lfactor * 4)) + "%)"
        document.getElementById("monocroma_7_" + a).hidden = true
        document.getElementById("monocroma_8_" + a).hidden = true
        document.getElementById("monocroma_9_" + a).hidden = true
        document.getElementById("monocroma_10_" + a).hidden = true
    }

    // This function does the exact same thing as the previous one
    // with the only difference being that the limunance exponent its inverted
    // so it goes from the inputed color to the second darkest, since the darkest one is pure black
    function monocromaticoDark(x, y, z, a){
        document.getElementById("monocroma_1_" + a).style.background = "RGB(" + x.value + "," + y.value + "," + z.value + ")"

        r = Number(x.value)
        g = Number(y.value)
        b = Number(z.value)
        
        rrange = r/255
        grange = g/255
        brange = b/255

        maxnum = Math.max(rrange, grange, brange)
        minnum = Math.min(rrange, grange, brange)
        diferencia = maxnum - minnum

        l = (maxnum + minnum) / 2

        if (diferencia === 0){
            s = diferencia
            h = 0
        }else{
            s = diferencia / (1 - Math.abs((l * 2) - 1))

            if (maxnum === rrange){
                h = 60 * (((grange - brange) / diferencia) % 6)
            }else if (maxnum === grange){
                h = 60 * (((brange - rrange) / diferencia) + 2)
            }else{
                h = 60 * (((rrange - grange) / diferencia) + 4)
            }
        }

        

        lfactor = -((l*100)/5)

        document.getElementById("monocroma_2_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)+(lfactor * 1)) + "%)"
        document.getElementById("monocroma_3_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)+(lfactor * 2)) + "%)" 
        document.getElementById("monocroma_4_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)+(lfactor * 3)) + "%)"
        document.getElementById("monocroma_5_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)+(lfactor * 4)) + "%)"
        document.getElementById("monocroma_7_" + a).hidden = true
        document.getElementById("monocroma_8_" + a).hidden = true
        document.getElementById("monocroma_9_" + a).hidden = true
        document.getElementById("monocroma_10_" + a).hidden = true
    }

    // This function also does the same, but gives the full spectrum
    // from second darkest to second brightest
    function monocromaticoFull(x, y, z, a){
        document.getElementById("monocroma_1_" + a).style.background = "RGB(" + x.value + "," + y.value + "," + z.value + ")"

        r = Number(x.value)
        g = Number(y.value)
        b = Number(z.value)
        
        rrange = r/255
        grange = g/255
        brange = b/255

        maxnum = Math.max(rrange, grange, brange)
        minnum = Math.min(rrange, grange, brange)
        diferencia = maxnum - minnum

        l = (maxnum + minnum) / 2

        if (diferencia === 0){
            s = diferencia
            h = 0
        }else{
            s = diferencia / (1 - Math.abs((l * 2) - 1))

            if (maxnum === rrange){
                h = 60 * (((grange - brange) / diferencia) % 6)
            }else if (maxnum === grange){
                h = 60 * (((brange - rrange) / diferencia) + 2)
            }else{
                h = 60 * (((rrange - grange) / diferencia) + 4)
            }
        }

        lfactor = -((l*100)/5)

        document.getElementById("monocroma_2_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)-(lfactor * 1)) + "%)"
        document.getElementById("monocroma_3_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)-(lfactor * 2)) + "%)" 
        document.getElementById("monocroma_4_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)-(lfactor * 3)) + "%)"
        document.getElementById("monocroma_5_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)-(lfactor * 4)) + "%)"
        
        document.getElementById("monocroma_7_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)+(lfactor * 4)) + "%)"
        document.getElementById("monocroma_7_" + a).hidden = false
        document.getElementById("monocroma_8_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)+(lfactor * 3)) + "%)"
        document.getElementById("monocroma_8_" + a).hidden = false
        document.getElementById("monocroma_9_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)+(lfactor * 2)) + "%)"
        document.getElementById("monocroma_9_" + a).hidden = false
        document.getElementById("monocroma_10_" + a).style.background = "HSL(" + h + "," + s*100 + "%," + ((l*100)+(lfactor * 1)) + "%)"
        document.getElementById("monocroma_10_" + a).hidden = false
    }
}