def longest_common_prefix(s1, s2):
    x = ''
    a = list(s1)
    b = list(s2)

    if(len(s1) >= len(s2)):
        for i in range(len(s2)):
            if(a[i] == b[i]):
                x += a[i]
            else:
                break
    else:
        for i in range(len(s1)):
            if(a[i] == b[i]):
                x += b[i]
            else:
                break
    return x

ans=longest_common_prefix('distance','disinfection') 
print(ans)
ans=longest_common_prefix('testing','technical') 
print(ans)
ans=longest_common_prefix('rosses','crosses') 
print(ans)
