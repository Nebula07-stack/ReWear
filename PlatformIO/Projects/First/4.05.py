def digits_in_string(s):
    digit_count = 0
    for char in s:
        if(char.isdigit() == True):
            digit_count += 1
    return digit_count

def check_password(pwd):

    ### Each of these are boolean variables. Fill in the appropriate expression or function call in place of True. 
    is_password_eight = True  ##true if password has 8 characters or more, else false
    is_password_alnum = True  ##true if password is alphanumeric, else false
    is_password_2d = True     ##true if password has 2 digits or more, else false 

    if(digits_in_string(pwd) < 2):
        is_password_2d = False
    elif(len(pwd) < 8):
        is_password_eight = False

    for char in pwd:
        if(char.isalpha() == False and char.isdigit() == False):
            is_password_alnum = False
            break

    if(is_password_eight == True and is_password_alnum == True and is_password_2d == True):
        return True
    return False
    
ans = digits_in_string('pokemon')
print(ans)
ans = digits_in_string('poke201mon')
print(ans)
ans = check_password('test') 
print(ans)
ans=check_password('testtest') 
print(ans)
ans=check_password('testt2@2') 
print(ans)
ans=check_password('testte22') 
print(ans)
