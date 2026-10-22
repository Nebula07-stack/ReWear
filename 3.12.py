def median(ls):
    ls.sort()
    n = int(len(ls))
    if( n % 2 != 0):
        b = int((n-1)/2)
        return ls[b]
    else:
        b = (ls[int(n/2)] + ls[int(n/2 - 1)]) / 2
        return b

a = median([5, 7, 3, 8, 6])
print(a)
b = median([5, 7, 3, 8, 6, 9])
print(b)

