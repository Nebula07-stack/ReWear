def modify(ls, value):
    ls[value] = 0
    return ls
 
a = [1,2,3,4,5]
b = modify(a,3) 
print(a)
print(b)

s = "La battaglia de legnano"
print( s[4:8] )            #Line 2
print( s[-2::-4] )         #Line 3
print( len( s.split()))    #Line 4