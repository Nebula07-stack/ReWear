def search( ls, value):
    n = len(ls)
    high = n-1
    low = 0
    while high >= low:
        mid = low + (high - low) // 2
        if(ls[mid] > value):
            high = mid - 1
        elif(ls[mid] < value):
            low = mid + 1
        elif(ls[mid] == value):
            return mid
    return None 

ls = [10,20,30,40,50,40]
print(search(ls, 30)) ### 2 
print(search(ls, 40)) ### 3 
print(search(ls, 41)) ### None 