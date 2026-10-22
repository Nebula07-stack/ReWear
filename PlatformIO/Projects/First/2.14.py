def fahrenheit_to_celsius(f):
    ABSOLUTE_ZERO = -273.15 
    C = ((f - 32)*5) / 9
    if(C < ABSOLUTE_ZERO):
        return None
    else:
        return round(C, 2)

print(fahrenheit_to_celsius(-500))
print(fahrenheit_to_celsius(32))
print(fahrenheit_to_celsius(99)) 
print(fahrenheit_to_celsius(212))