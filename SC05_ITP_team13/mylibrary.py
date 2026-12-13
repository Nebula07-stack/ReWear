def calculate_total(adults, children, hours, days):
    PEAK_ADULT_PRICE = 15
    PEAK_CHILD_PRICE = 6
    NONPEAK_ADULT_PRICE = 10
    NONPEAK_CHILD_PRICE = 4
    children_price = 0
    adult_price = 0

    if days in [':red[Monday]', ':orange[Tuesday]', ':yellow[Wednesday]', ':green[Thursday]', ':blue[Friday]']:
        day_type = 'Weekday'
    else:
        day_type = 'Weekend'

    if hours == ':red[8:00 ~ 17:00]' and day_type == 'Weekday':
        if children == 0:
            if adults < 4:
                adult_price = adults * PEAK_ADULT_PRICE
            elif 3 <= adults < 10:
                adult_price = adults * PEAK_ADULT_PRICE * 0.8
            else:
                adult_price = adults * PEAK_ADULT_PRICE * 0.65
        else:
            if adults < 3 and children < 2:
                adult_price = adults * PEAK_ADULT_PRICE
                children_price = children * PEAK_CHILD_PRICE
            elif adults >= 3 and children < 2:
                adult_price = adults * PEAK_ADULT_PRICE * 0.9
                children_price = children * PEAK_CHILD_PRICE * 0.9
            elif adults >= 3 and children < 4:
                adult_price = adults * PEAK_ADULT_PRICE * 0.75
                children_price = children * PEAK_CHILD_PRICE * 0.75
            else:
                adult_price = adults * PEAK_ADULT_PRICE * 0.75
                children_price = (children - 1) * PEAK_CHILD_PRICE * 0.75

    if hours == ':red[8:00 ~ 17:00]' and day_type == 'Weekend':
        PEAK_ADULT_PRICE = 15 * 1.5
        PEAK_CHILD_PRICE = 6 * 1.5
        if children == 0:
            if adults < 4:
                adult_price = adults * PEAK_ADULT_PRICE
            elif 3 <= adults < 10:
                adult_price = adults * PEAK_ADULT_PRICE * 0.8
            else:
                adult_price = adults * PEAK_ADULT_PRICE * 0.65
        else:
            if adults < 3 and children < 2:
                adult_price = adults * PEAK_ADULT_PRICE
                children_price = children * PEAK_CHILD_PRICE
            elif adults >= 3 and children < 2:
                adult_price = adults * PEAK_ADULT_PRICE * 0.9
                children_price = children * PEAK_CHILD_PRICE * 0.9
            elif adults >= 3 and children < 4:
                adult_price = adults * PEAK_ADULT_PRICE * 0.75
                children_price = children * PEAK_CHILD_PRICE * 0.75
            else:
                adult_price = adults * PEAK_ADULT_PRICE * 0.75
                children_price = (children - 1) * PEAK_CHILD_PRICE * 0.75

    if hours == ':blue[17:00 ~ 1:00]' and day_type == 'Weekday':
        if children == 0:
            if adults < 4:
                adult_price = adults * NONPEAK_ADULT_PRICE
            elif 3 <= adults < 10:
                adult_price = adults * NONPEAK_ADULT_PRICE * 0.8
            else:
                adult_price = adults * NONPEAK_ADULT_PRICE * 0.65
        else:
            if adults < 3 and children < 2:
                adult_price = adults * NONPEAK_ADULT_PRICE
                children_price = children * NONPEAK_CHILD_PRICE
            elif adults >= 3 and children < 2:
                adult_price = adults * NONPEAK_ADULT_PRICE * 0.9
                children_price = children * NONPEAK_CHILD_PRICE * 0.9
            elif adults >= 3 and children < 4:
                adult_price = adults * NONPEAK_ADULT_PRICE * 0.75
                children_price = children * NONPEAK_CHILD_PRICE * 0.75
            else:
                adult_price = adults * NONPEAK_ADULT_PRICE * 0.75
                children_price = (children - 1) * NONPEAK_CHILD_PRICE * 0.75

    if hours == ':blue[17:00 ~ 1:00]' and day_type == 'Weekend':
        NONPEAK_ADULT_PRICE = 10 * 1.5    
        NONPEAK_CHILD_PRICE = 4 * 1.5
        if children == 0:
            if adults < 4:
                adult_price = adults * NONPEAK_ADULT_PRICE
            elif 3 <= adults < 10:
                adult_price = adults * NONPEAK_ADULT_PRICE * 0.8
            else:
                adult_price = adults * NONPEAK_ADULT_PRICE * 0.65
        else:
            if adults < 3 and children < 2:
                adult_price = adults * NONPEAK_ADULT_PRICE
                children_price = children * NONPEAK_CHILD_PRICE
            elif adults >= 3 and children < 2:
                adult_price = adults * NONPEAK_ADULT_PRICE * 0.9
                children_price = children * NONPEAK_CHILD_PRICE * 0.9
            elif adults >= 3 and children < 4:
                adult_price = adults * NONPEAK_ADULT_PRICE * 0.75
                children_price = children * NONPEAK_CHILD_PRICE * 0.75
            else:
                adult_price = adults * NONPEAK_ADULT_PRICE * 0.75
                children_price = (children - 1) * NONPEAK_CHILD_PRICE * 0.75

    return round(adult_price, 2), round(children_price, 2)

def shoe_guides(items): 
    PRICE_PER_ITEM = 4
    if items >= 4:
        return round(items * PRICE_PER_ITEM * 0.80, 2)
    else:
        return round(items * PRICE_PER_ITEM * 1.00, 2)