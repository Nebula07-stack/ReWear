def get_zero_matrix(m, n):
    out = [0]*(n)
    total = []
    for i in range(m):
        total.append(out.copy())
    return total

ls = get_zero_matrix(2, 3)
print(ls)
ls[1][2] = 7
print(ls)

ls = get_zero_matrix(1, 4)
print(ls)
ls = get_zero_matrix(3, 1)
print(ls)