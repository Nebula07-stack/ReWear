def diff(pp):
    dp = {}
    all_keys = list(pp.keys())
    for i in all_keys:
        if (i >= 1):
            dp[i - 1] = i*pp[i]
    return dp

p={0:-3, 3:2, 5:-1} 
result = diff(p)
print(result)

