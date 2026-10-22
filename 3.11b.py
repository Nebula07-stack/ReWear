def is_valid_index( ls, index):
    a = len(ls)
    max_pos_index = a - 1
    max_neg_index = -a
    if(index <= max_pos_index and index >= max_neg_index):
        return True
    else:
        return False

def swap_elements(ls, index1, index2):

   if(is_valid_index(ls, index1) == True and is_valid_index(ls, index2) == True):
        ls_copy = ls[:]
        a = ls_copy[index1]
        b = ls_copy[index2]
        temp = a
        a = b
        b = temp
        ls_copy[index1] = a
        ls_copy[index2] = b
        return ls_copy
   else:
       return None

ls = [3, 6, 8, 7]
newls1 = swap_elements(ls, 2, 3)
print(newls1)
print(newls1 is ls)
newls2 = swap_elements(ls, -3, -1)
print(newls2)
result = swap_elements(ls, 3, 4)
print(result)
