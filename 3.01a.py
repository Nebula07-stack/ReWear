def middle_list(ls):
    new = []
    a = len(ls) 
    new = ls[1:a-1]
    return new

a = middle_list([1,9])
print(a)
a = middle_list( [1,9,4] )
print(a)

