#include <iostream>
using namespace std;

// Empty class has size of 1 byte. TO differentiate b/w object.
// class a
// {
//     int b;
//     int c;
// };

// int main()
// {
//     a obj;
//     cout << sizeof(obj) << " ";
// }

// Allocating Dynamic memory  using pointer

class Student{
    public:
    string name;
    int age, roll_number;
    string grade;

};

int main ()
{
    Student *S = new Student; //S is s pointer not a Student Object
    (*S).name = "Raja";
    (*S).age = 10;
    (*S).roll_number = 21;
    (*S).grade = "A+";

    cout<<S->name<<" ";
    cout<<S->roll_number<<" ";
    cout<<S->age<<" ";
};
