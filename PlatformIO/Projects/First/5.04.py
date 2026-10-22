def get_base_counts(dna):
    dd = {}
    a = 0
    c = 0
    g = 0
    t = 0
    for i in dna:
        if(i == 'A'):
            a += 1
        elif(i == 'C'):
            c += 1
        elif(i == 'G'):
            g += 1
        elif(i == 'T'):
            t += 1
        else:
            return ('The input DNA string is invalid')
    dd['A'] = a
    dd['C'] = c
    dd['G'] = g
    dd['T'] = t
    return dd

result = get_base_counts('AACCCGT')
print(result)
result = get_base_counts('AACCG')
print(result)
result = get_base_counts('AAB')
print(result)

