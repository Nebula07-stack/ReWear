def calculate_bmi( weight, height):
    height = height/100
    bmi = float(weight/(height**2))
    rounded_bmi = round(bmi, 1)
    return rounded_bmi

def describe_bmi(bmi):
    if( bmi >= 27.5):
        return 'high risk'
    elif( 23 <= bmi < 27.5): 
        return 'moderate risk'
    elif( 18.5 <= bmi < 23):
        return 'low risk'
    else:
        return 'nutritional deficiency'

def bmi_information(weight, height):
    bmi_info = (f"Your BMI is {calculate_bmi(weight, height)} and your category is {describe_bmi(calculate_bmi(weight, height))}.")
    return bmi_info

info = bmi_information(70, 167) 
print(info)
    
    