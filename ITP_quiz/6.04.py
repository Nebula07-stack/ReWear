def find_average(ls):
    out = []
    inside = []
    all_value = 0
    num = 0
    for i in range(len(ls)):
        value = 0
        ave_value = 0
        for j in ls[i]:
            value += j
        all_value += value
        num += len(ls[i])
        ave_value = value / len(ls[i])
        inside.append(round(ave_value, 2))
    total_ave = all_value / num
    out.append(inside)
    out.append(round(total_ave, 2))
    return out

ls = [[3,4],[5,6,9],[-1,2,8]]
ans=find_average(ls) 
print(ans)
            