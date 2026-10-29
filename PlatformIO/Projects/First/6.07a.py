def scalar_multiply(ls, a):
    rows = len(ls)
    cols = len(ls[0])
    for i in range(rows):
        for j in range(cols):
            ls[i][j] *= a
    return ls

A = [ [10 , 20, 30 ] ,
      [40, 50, 60] ]
scalar_multiply(A, 0.2)
print(A)