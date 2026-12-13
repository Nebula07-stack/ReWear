def translate_point(dd,key,vector):
    if((key in dd) == True):
        first_list = list(dd[key])
        second_list = list(vector)
        new_list = []
        new_list.append(first_list[0] + second_list[0])
        new_list.append(first_list[1] + second_list[1])
        new_tuple = tuple(new_list)
        dd[key] = new_tuple
        return dd
    return dd

dd = {'A': (1,2), 'B': (-3,4), 'C': (-1,2)}
key = 'A'
vector = (3, 2)
translate_point(dd, key, vector)
print(dd)

dd2 = {'F': (1,2), 'G': (-3,4), 'H': (-1,2)}
key = 'D'
vector = (3, 2)
translate_point(dd2, key, vector)
print(dd2)