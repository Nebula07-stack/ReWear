def seconds_to_hours( seconds):
    HOURS = seconds//3600
    MINUTES = (seconds - HOURS*3600)//60
    SECONDS = seconds - HOURS*3600 - MINUTES*60
    
    return (HOURS, MINUTES, SECONDS)

print(seconds_to_hours(29500))
print(seconds_to_hours(7210))