#include <string.h>
#include <iostream>
using namespace std;

struct Buying_Data{
    double price = 0.0;
    int number = 0;
    string Eggs;
};

int main(){
    Buying_Data data_1, data_2;
    cin>>data_1.price>>data_1.number;
    cout<<"The total amount is : "<<data_1.price*data_1.number<<endl;

    int a;
    string b;
    a = 10;
    b = "Apple";
    cout<<a<<"\t"<<b;
    
    return 0;
}
    
