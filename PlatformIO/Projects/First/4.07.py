def binary_to_decimal(s):
    number = 0
    for i in range(len(s)):
        if(s[-i-1] == '1'):
            number += 2**i
    return number

print(binary_to_decimal('100'))  
print(binary_to_decimal('101'))  
print(binary_to_decimal('10001'))  
print(binary_to_decimal('10101'))    

       