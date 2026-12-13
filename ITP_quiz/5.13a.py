def replace_values(ls,value1,value2):
    for i in range(len(ls)):
        if(ls[i] == value1):
            ls[i] = value2
    return ls

ls1 = [3, 9, 5, 10, 2, 4, 10, 3]
value1 = 3
value2 = 12
replace_values(ls1, value1, value2)
print(ls1)

ls2 = [4, 9, 5, 10, 2, 4, 10, 4]
value1 = 3
value2 = 12
replace_values(ls2, value1, value2)
print(ls2)