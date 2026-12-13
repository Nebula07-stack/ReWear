def get_zero_matrix(m, n):
    out = [0]*(n)
    total = []
    for i in range(m):
        total.append(out.copy())
    return total
    
def transpose_matrix(ls):
    rows = len(ls)
    cols = len(ls[0])
    matrix = get_zero_matrix(cols, rows)
    for i in range(rows):
        for j in range(cols):
            matrix[j][i] = ls[i][j]
    return matrix


A = [ [1 , 2, 3 ] ,
      [40, 50, 60] ]
print(transpose_matrix(A))