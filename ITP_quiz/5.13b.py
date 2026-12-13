def replace_values_new(ls,value1,value2):
    new_ls = ls[:]
    for i in range(len(new_ls)):
        if(new_ls[i] == value1):
            new_ls[i] = value2
    return new_ls

ls1 = [3, 9, 5, 10, 2, 4, 10, 3]
ls2 = replace_values_new(ls1, 3, 12)
print("ls1", ls1)
print("ls2", ls2)

ls3 = [4, 9, 5, 10, 2, 4, 10, 4]
ls4 = replace_values_new(ls3, 3, 12)
print("ls3", ls3)
print("ls4", ls4)