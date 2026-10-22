def get_odd_numbers(ls):
    new_ls = []
    for i in ls:
        if(i % 2 != 0):
            new_ls.append(i)
    new_ls.sort()
    return new_ls

a = get_odd_numbers( [3, 2, 1] )
print(a)
b = get_odd_numbers( [43, 30, 27, -3] )
print(b)