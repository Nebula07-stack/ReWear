import copy

def scalar_multiply_new(ls, a):
    new_ls = copy.deepcopy(ls)
    rows = len(new_ls)
    cols = len(new_ls[0])
    for i in range(rows):
        for j in range(cols):
            new_ls[i][j] *= a
    return new_ls

A = [ [10, 20, 30 ] ,
      [40, 50, 60] ]
B = scalar_multiply_new(A, 0.2)
print(A)
print(B)