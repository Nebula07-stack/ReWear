def has_list(ls):
    for element in ls:
        if(isinstance(element, list) == True):
            return True
    return False

a = [10, 20, [30, 40] , 'apple' ]
print(has_list(a))
b = [10, 20, 30, 40 , 'apple' ]
print(has_list(b))