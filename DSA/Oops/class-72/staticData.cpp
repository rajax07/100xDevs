// Static Data Member
#include<iostream>
using namespace std;

class Customer
{
    string name;
    int account_number;
    int  balance;
    static int total_customer;// this is attributes of classes or clas member

    public:

    Customer(string name, int account_number, int balance)
    {
        this->name = name;
        this->account_number = account_number;
        this->balance = balance;
        total_customer++;

    }

    void display(){
        cout<<name<<" "<<account_number<<" "<<balance<<" "<<total_customer<<endl;

    }
    void display_total(){
        cout<<total_customer<<endl;
    }
};

int Customer::total_customer=0; // intitailzed 

int main()
{
    Customer A1("Raja",337, 446);
    Customer A2("Vaayu", 45, 25);
    
    //accessing static data member without object, fisrt made it access public.
    //Customer::total_customer = 5;
    // A1.display_total();
}