def is_valid_index( ls, index):
    a = len(ls)
    max_pos_index = a - 1
    max_neg_index = -a
    if(index <= max_pos_index and index >= max_neg_index):
        return True
    else:
        return False

ls = [1, 2, 3] 
print( is_valid_index( ls, 3) )
print( is_valid_index( ls, 2) )
print( is_valid_index( ls, -3) )
print( is_valid_index( ls, -4) )
