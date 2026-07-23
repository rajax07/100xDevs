//Oops by rohit negi

#include<iostream>
using namespace std;

class Student
{
    public:
    string name, grade;
    int age, roll_number;

    // Function Getter and Setter
    public:
    void setname(string s){
        name = s;
    }
    void setage(int a){
        age = a;
    }
    void getname(){
        cout<<name<<endl;
    }
    int getage(){
        return age;
    }
};

int main()
{
    Student S1;
    S1.setname("Rohit");
    S1.setage(10);
    S1.getname();
    cout<<S1.getage();
    // S1.name = "Raja";
    // S1.grade = "A=";
    // S1.age = 12;
    // S1.roll_number = 4;
    
    // cout<<S1.age<<" "<<endl;
       
    // Student S2;
    // S2.name = "Vaayu";
    // S2.grade = "A";
    // S2.age = 18;
    // S2.roll_number = 16;

    // cout<<S2.roll_number<<" ";


}