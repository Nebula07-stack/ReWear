def is_palindrome(s):
    a = list(s)
    for i in range(len(a)):
        if(a[i] == a[-1-i]):
            return True
        return False

def is_palindrome(s):
    t = s[-1::-1]
    print(t)
    return s == t

result = is_palindrome('civic')
print(result)
result = is_palindrome('sonar')
print(result)


