def translate_point_new(dd,key,vector):
    dd_out = dd.copy()
    if((key in dd_out) == True):
        first_list = list(dd_out[key])
        second_list = list(vector)
        new_list = []
        new_list.append(first_list[0] + second_list[0])
        new_list.append(first_list[1] + second_list[1])
        new_tuple = tuple(new_list)
        dd_out[key] = new_tuple
        return dd_out
    return dd_out

dd = {'A': (1,2), 'B': (-3,4), 'C': (-1,2)}
key = 'A'
vector = (3, 2)
d_new = translate_point_new(dd, key, vector)
print(dd)
print(d_new)
print(dd is d_new)
