def get_value(ls, i, j): 
    for a in range(len(ls)):
        for b in range(len(ls[a])):
            if(i == a and j == b):
                return ls[a][b]

ls = [ [10, 20, 30, 40], [61, 71, 81, 91], [ 35, 45, 55, 65] ] 
print( get_value( ls, 2, 1) ) # 45
print( get_value( ls, 0, 3) ) # 40