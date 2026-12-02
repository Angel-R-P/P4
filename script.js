{
    function update(){
        calculateDecToHex()
        rgbToMono()

        if (bright.checked == true){
            monochromatic(red, green, blue, "1", true, true)
            monochromatic(in1, in2, in3, "2", true, true)
        }else if (dark.checked == true){
            monochromatic(red, green, blue, "1", false, true)
            monochromatic(in1, in2, in3, "2", false, true)
        }else{
            monochromatic(red, green, blue, "1", true, false)
            monochromatic(in1, in2, in3, "2", true, false)
        }

        cuadraticColors()
        cuadraticPalette(2, 0)
        cuadraticPalette(3, 1)
        cuadraticPalette(4, 2)
        cuadraticPalette(5, 3)

        triadicPalette(2, 0)
        triadicPalette(3, 1)
        triadicPalette(4, 2)
    }
}


{
    // This function alongside checknum(x, y) its used to set the value
    // of both the slide bars and the number box alongside them
    function updateNumber(x, y){
        if (x.value === "") return;
        y.value = x.value
        update()
    }

    // This function is used to calculate the conversion to hexadecimal
    // and to calculate the inverted color
    function calculateDecToHex(){
        code1.value = "RGB(" + red.value + ", " + green.value + ", " + blue.value + ")"
        panel1.style.background = code1.value

        // we transform the decimal numbers to hexadecimal, eacg one its only 2 hexadecimal characters
        numredhex.value=(1*numred.value).toString(16).padStart(2, "0")
        numgreenhex.value=(1*numgreen.value).toString(16).padStart(2, "0")
        numbluehex.value=(1*numblue.value).toString(16).padStart(2, "0")

        code2.value = "#" + numredhex.value + numgreenhex.value + numbluehex.value

        red.style.accentColor = code2.value
        green.style.accentColor = code2.value
        blue.style.accentColor = code2.value

        // we invert the color by substracting the RGB values from 255
        in1.value = 255 - red.value
        in2.value = 255 - green.value
        in3.value = 255 - blue.value

        panel2.style.background = "RGB(" + in1.value + ", " + in2.value + ", " + in3.value + ")"

        // we calculate the hexadecimal value of the inverted color
        innumredhex=(1*in1.value).toString(16).padStart(2, "0")
        innumgreenhex=(1*in2.value).toString(16).padStart(2, "0")
        innumbluehex=(1*in3.value).toString(16).padStart(2, "0")

        code3.value = "RGB(" + in1.value + ", " + in2.value + ", " + in3.value + ")"
        code4.value = "#" + innumredhex + innumgreenhex + innumbluehex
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

        updateNumber(x, y)
    }
}


{
    // This function is used to gradually transform a color to its 
    // grayscale value
    function rgbToMono(){
        greyscale_1.style.background = code1.value

        r = Number(red.value)
        g = Number(green.value)
        b = Number(blue.value)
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
    // both the inputed color and the inverted color, from the darkest to the brightest
    function monochromatic(x, y, z, a, bright, fullness){
        document.getElementById("monochrome_1_" + a).style.background = "RGB(" + x.value + "," + y.value + "," + z.value + ")"

        let [hue, saturation, luminosity] = rgbTohsl(x, y, z)


        if (bright === true){
            // This is also for the step size, we do 6 instead of 4 this time because the first
            // value its always black and the last value its always white
            var luminosity_factor = -((luminosity*100)/6)
        }else{
            var luminosity_factor = (luminosity*100)/6
        }

        document.getElementById("monochrome_2_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)-(luminosity_factor * 1)) + "%)"
        document.getElementById("monochrome_3_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)-(luminosity_factor * 2)) + "%)" 
        document.getElementById("monochrome_4_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)-(luminosity_factor * 3)) + "%)"
        document.getElementById("monochrome_5_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)-(luminosity_factor * 4)) + "%)"
        document.getElementById("monochrome_6_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)-(luminosity_factor * 5)) + "%)"

        document.getElementById("monochrome_7_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)+(luminosity_factor * 4)) + "%)"
        document.getElementById("monochrome_7_" + a).hidden = fullness
        document.getElementById("monochrome_8_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)+(luminosity_factor * 3)) + "%)"
        document.getElementById("monochrome_8_" + a).hidden = fullness
        document.getElementById("monochrome_9_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)+(luminosity_factor * 2)) + "%)"
        document.getElementById("monochrome_9_" + a).hidden = fullness
        document.getElementById("monochrome_10_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)+(luminosity_factor * 1)) + "%)"
        document.getElementById("monochrome_10_" + a).hidden = fullness
    }
}


{
    function copyToClipboard(x){
        navigator.clipboard.writeText(x.style.background);
    }

    function rgbTohsl(x, y, z){
        var red = Number(x.value)
        var green = Number(y.value)
        var blue = Number(z.value)

        // we make the RGB values go from 0 to 1 instead of 0 to 255
        var red_range = red/255
        var green_range = green/255
        var blue_range = blue/255

        // we calculate the largest and tiniest value of the range
        // In order to make the palette, since RGB mixes the brightness of the color
        // in the 3 values, we will transform RGB to HSL
        // That way, we can change the luminosity (brightness) at our needs
        var maxnum = Math.max(red_range, green_range, blue_range)
        var minnum = Math.min(red_range, green_range, blue_range)
        var difference = maxnum - minnum

        var luminosity = (maxnum + minnum) / 2
        var saturation
        var hue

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
        if (difference === 0){
            saturation = difference
            hue = 0
        }else{
            saturation = difference / (1 - Math.abs((luminosity * 2) - 1))

            if (maxnum === red_range){
                hue = 60 * (((green_range - blue_range) / difference) % 6)
            }else if (maxnum === green_range){                                  // Imagine the colors to be in a circle which is divided in 3 sectors, red green and blue respectively
                hue = 60 * (((blue_range - red_range) / difference) + 2)        // This piece of codes tells us 2 things, which sector of the circle the inputed color is
            }else{                                                              // And in which direction it is deviating
                hue = 60 * (((red_range - green_range) / difference) + 4)
            }
        }

        return [hue, saturation, luminosity]
    }

    function cuadraticColors(){
        let [hue, saturation, luminosity] = rgbTohsl(red, green, blue)
        cuadratic_1_1.style.background = "HSL(" + (hue+0) + "," + saturation*100 + "%," + luminosity*100 + "%)"
        cuadratic_1_2.style.background = "HSL(" + (hue+90) + "," + saturation*100 + "%," + luminosity*100 + "%)"
        cuadratic_1_3.style.background = "HSL(" + (hue+180) + "," + saturation*100 + "%," + luminosity*100 + "%)"
        cuadratic_1_4.style.background = "HSL(" + (hue+270) + "," + saturation*100 + "%," + luminosity*100 + "%)"
    }

    function cuadraticPalette(cuadratic_id, cuadratic_sector){
        let [hue, saturation, luminosity] = rgbTohsl(red, green, blue)
        hue = hue + (cuadratic_sector * 90)

        var luminosity_factor = (luminosity*100)/6

        document.getElementById("cuadratic_" + cuadratic_id + "_1").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) - (luminosity_factor*4)) + "%)"
        document.getElementById("cuadratic_" + cuadratic_id + "_2").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) - (luminosity_factor*3)) + "%)"
        document.getElementById("cuadratic_" + cuadratic_id + "_3").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) - (luminosity_factor*2)) + "%)"
        document.getElementById("cuadratic_" + cuadratic_id + "_4").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) - (luminosity_factor*1)) + "%)"
        document.getElementById("cuadratic_" + cuadratic_id + "_5").style.background = "HSL(" + hue + "," + saturation*100 + "%," + luminosity*100 + "%)"
        document.getElementById("cuadratic_" + cuadratic_id + "_6").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) + (luminosity_factor*1)) + "%)"
        document.getElementById("cuadratic_" + cuadratic_id + "_7").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) + (luminosity_factor*2)) + "%)"
        document.getElementById("cuadratic_" + cuadratic_id + "_8").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) + (luminosity_factor*3)) + "%)"
        document.getElementById("cuadratic_" + cuadratic_id + "_9").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) + (luminosity_factor*4)) + "%)"
        document.getElementById("cuadratic_" + cuadratic_id + "_10").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) + (luminosity_factor*5)) + "%)"
    }

    function triadicPalette(cuadratic_id, cuadratic_sector){
        let [hue, saturation, luminosity] = rgbTohsl(red, green, blue)
        hue = hue + (cuadratic_sector * 120)

        var luminosity_factor = (luminosity*100)/6

        document.getElementById("triadic_" + cuadratic_id + "_1").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) - (luminosity_factor*4)) + "%)"
        document.getElementById("triadic_" + cuadratic_id + "_2").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) - (luminosity_factor*3)) + "%)"
        document.getElementById("triadic_" + cuadratic_id + "_3").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) - (luminosity_factor*2)) + "%)"
        document.getElementById("triadic_" + cuadratic_id + "_4").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) - (luminosity_factor*1)) + "%)"
        document.getElementById("triadic_" + cuadratic_id + "_5").style.background = "HSL(" + hue + "," + saturation*100 + "%," + luminosity*100 + "%)"
        document.getElementById("triadic_" + cuadratic_id + "_6").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) + (luminosity_factor*1)) + "%)"
        document.getElementById("triadic_" + cuadratic_id + "_7").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) + (luminosity_factor*2)) + "%)"
        document.getElementById("triadic_" + cuadratic_id + "_8").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) + (luminosity_factor*3)) + "%)"
        document.getElementById("triadic_" + cuadratic_id + "_9").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) + (luminosity_factor*4)) + "%)"
        document.getElementById("triadic_" + cuadratic_id + "_10").style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100) + (luminosity_factor*5)) + "%)"
    }
}