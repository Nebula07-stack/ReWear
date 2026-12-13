def max_list(inlist):
    out = []
    for i in range(len(inlist)):
        max_value = inlist[i][0]
        for j in range(len(inlist[i])):
            if(j < len(inlist[i])):
                max_value = max(max_value, inlist[i][j])
        out.append(max_value)
    return out

inlist = [[1 ,2 ,3] ,[4 ,5]]
print(max_list(inlist))
inlist = [[3 ,4 ,5 ,2] ,[1 ,7] ,[8 ,0 , -1] ,[2]]
print(max_list(inlist))
inlist = [[3 ,4 ,5 ,2]]
print(max_list(inlist)) 