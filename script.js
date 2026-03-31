
        function Calculate(){
            var age = parseInt(document.getElementById("age").value);
            var height = parseInt(document.getElementById("height").value);
            var weight = parseInt(document.getElementById("weight").value);
            
            if(!height || !weight){
              document.getElementById("result").innerHTML = "! Please enter valid height and weight";
            }

            var bmi = (weight/Math.pow((height/100),2));

            var category = "";
            if(bmi < 18.5){
                category = "Weightless";
            }

            else if(bmi >= 18.5 && bmi <= 24.9){
                category = "Normal BMI";
            }
            else if(bmi >= 25 && bmi <= 29.9){
                category = "Overweight BMI";
            }
            else{
                category = "Obese";
            }

          document.getElementById("result").innerHTML = `Your BMI is <b> ${bmi.toFixed(2)} </b> ${category}`

        }
    