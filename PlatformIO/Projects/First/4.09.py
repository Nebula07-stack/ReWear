def get_base_counts(dna):
    a = list(dna)
    sum_A = 0
    sum_G = 0
    sum_C = 0
    sum_T = 0
    number = []
    for char in dna:
        if(char == 'A'):
            sum_A += 1
        elif(char == 'G'):
            sum_G += 1
        elif(char == 'C'):
            sum_C += 1
        elif(char == 'T'):
            sum_T += 1
    number.append(sum_A)
    number.append(sum_C)
    number.append(sum_G)
    number.append(sum_T)
    for char in dna:
        if(char != 'A' and char != 'C' and char != 'G' and char != 'T'):
            number = []
    return number

result = get_base_counts('AACCCGT')
print(result)
result = get_base_counts('AACCG')
print(result)
result = get_base_counts('AAB')
print(result)   