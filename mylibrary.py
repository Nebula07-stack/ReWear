## Business Logic ---------------------------------------------------------------------
## This file stores functions that implement the business logic.
## 1) calculate_total: Takes in the number of adults and children and returns the total price. 
## Currently, it returns 0,0. Modify the code so that it returns the total price of the tickets. 
##
## 2) audio_guides: Takes in the number of items and return the total price.
## Currently, it returns 0. Modify the code so that it returns the total price according to the number of items. 
## ------------------------------------------------------------------------------------

def calculate_total( adults, children, ticket_type):
    PEAK_ADULT_PRICE = 15
    PEAK_CHILD_PRICE = 6
    NONPEAK_ADULT_PRICE = 10
    NONPEAK_CHILD_PRICE = 4
    if(ticket_type == 'Peak'):
        if(children == 0):
            if(adults < 4):
                adult_price = adults*PEAK_ADULT_PRICE
            elif(3 <= adults < 10):
                adult_price = adults*PEAK_ADULT_PRICE*0.8
            else:
                adult_price = adults*PEAK_ADULT_PRICE*0.65
        else:
            if(adults < 3 and children < 2):
                adult_price = adults*PEAK_ADULT_PRICE
                children_price = children*PEAK_CHILD_PRICE
            elif(adults >= 3 and children < 2):
                adult_price = adults*PEAK_ADULT_PRICE*0.9
                children_price = children*PEAK_CHILD_PRICE*0.9
            elif(adults >= 3 and children < 4):
                adult_price = adults*PEAK_ADULT_PRICE*0.75
                children_price = children*PEAK_CHILD_PRICE*0.75
            else:
                adult_price = adults*PEAK_ADULT_PRICE*0.75
                children_price = (children - 1)*PEAK_CHILD_PRICE*0.75

    if(ticket_type == 'Off-Peak'):
            if(children == 0):
                if(adults < 4):
                    adult_price = adults*NONPEAK_ADULT_PRICE
                elif(3 <= adults < 10):
                    adult_price = adults*NONPEAK_ADULT_PRICE*0.8
                else:
                    adult_price = adults*NONPEAK_ADULT_PRICE*0.65
            else:
                if(adults < 3 and children < 2):
                    adult_price = adults*NONPEAK_ADULT_PRICE
                    children_price = children*NONPEAK_CHILD_PRICE
                elif(adults >= 3 and children < 2):
                    adult_price = adults*NONPEAK_ADULT_PRICE*0.9
                    children_price = children*NONPEAK_CHILD_PRICE*0.9
                elif(adults >= 3 and children < 4):
                    adult_price = adults*NONPEAK_ADULT_PRICE*0.75
                    children_price = children*NONPEAK_CHILD_PRICE*0.75
                else:
                    adult_price = adults*NONPEAK_ADULT_PRICE*0.75
                    children_price = (children - 1)*NONPEAK_CHILD_PRICE*0.75

    return adult_price, children_price

def shoe_guides(items): 
    PRICE_PER_ITEM = 4
    if(items >= 4):
        return round(items*PRICE_PER_ITEM*0.80, 2)
    else:
        return round(items*PRICE_PER_ITEM, 2)
