import java.util.Scanner;
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.util.ArrayList;
import java.util.InputMismatchException;

public class Main {

    static Scanner input = new Scanner(System.in);
    static ArrayList<Student> students = new ArrayList<>();



    // Helper
    public static double inputGrade(String subject) {
        while (true) {
            try {
                System.out.print("Enter " + subject + ": ");
                double grade = input.nextDouble();
                
                if (grade >= 0 && grade <= 100) {
                    input.nextLine();
                    return grade;

                } else {
                    System.out.println("Grade must be between 0 and 100.");
                }
            } catch (InputMismatchException e) {
                System.out.println("Invalid Input. Please enter a Number");
                input.nextLine();
            }
        }
    }




    // Features
    public static void menu() {
        System.out.println("===== Student Management System =====\n" +
            "1. Add Student\n" +
            "2. View Students\n" +
            "3. Search Student\n" +
            "4. Highest Average\n" +
            "5. Lowest Average\n" + 
            "6. Edit Student\n" +
            "7. Exit");

    }


    public static void addStudent() {
        boolean decision = true;
        do {
            System.out.print("Enter Name: ");
            String name = input.nextLine();

            double math = inputGrade("Math");
            double english = inputGrade("English");
            double science = inputGrade("Science");
            students.add(new Student(name, math, english, science));
            
            
            while (true) {
                System.out.println("Add another Student? (Y/N)");
                String choice = input.nextLine();

                if (choice.equalsIgnoreCase("Y")) {
                    break;
        
                } else if (choice.equalsIgnoreCase("N")) {
                    decision = false;
                    break;
    
                } else {
                    System.out.println("Invalid Input. Please enter Y or N.");
                }

            }


        } while(decision);
    }






    public static void viewStudents() {
        if (students.isEmpty()) {
            System.out.println("No student available");
            return;
        }

        for (int i = 0; i < students.size(); i++) {
                    students.get(i).viewStudent();
                }
    }


    public static void highestAvg() {
        if (students.isEmpty()) {
            System.out.println("No student available");
            return;
        }

        double highest = students.get(0).calculateAvg();
        int highestIndex = 0;
        

        for (int i = 1; i < students.size(); i++) {
            double currentAvg = students.get(i).calculateAvg();
            if (currentAvg > highest) {
                highest = currentAvg;
                highestIndex = i;
            }

            
        }
        students.get(highestIndex).viewStudent();
        
    }
    

    public static void lowestAvg() {
        if (students.isEmpty()) {
            System.out.println("No student available");
            return;
        }

        double lowest = students.get(0).calculateAvg();
        int lowestIndex = 0;


        for (int i = 0; i < students.size(); i++) {
            double currentAvg = students.get(i).calculateAvg();
            if (currentAvg < lowest) {
                lowest = currentAvg;
                lowestIndex = i;
            }
        }
        students.get(lowestIndex).viewStudent();

    }


    public static void searchStudent() {
        System.out.print("Enter Name: ");
        String search = input.nextLine();

        boolean found = false;

        for (int i = 0; i < students.size(); i++) {
            if (search.equalsIgnoreCase(students.get(i).getName())) {
                System.out.println("Student Found!");
                students.get(i).viewStudent();
                found = true;
                break;
            }        
        }
        if (!found) {
            System.out.println("Student not Found.");
        }
    }



    public static void editStudent() {
        System.out.print("Enter Name: ");
        String search = input.nextLine();

        boolean found = false;

        for (int i = 0; i < students.size(); i++) {
            if (search.equalsIgnoreCase(students.get(i).getName())) {
                System.out.println("Student Found!");
                System.out.println("Select subject to edit:\n" +
                                    "1. Math\n" + 
                                    "2. English\n" + 
                                    "3. Science");
                int choice = input.nextInt();
                input.nextLine();
                switch (choice) {
                    case 1:
                        students.get(i).setMath(inputGrade("new Math"));
                        break;
                
                    case 2:
                        students.get(i).setEnglish(inputGrade("new English"));
                        break;
                        
                    case 3:
                        students.get(i).setScience(inputGrade("new Science"));
                        break;

                    default:
                        System.out.println("Invalid Input!");
                    }


                students.get(i).viewStudent();
                System.out.println("Student updated successfully!");
                found = true;
                break;
            }        
        }
        if (!found) {
            System.out.println("Student not Found.");
        }
    }
    



    public static void saveStudents() {
        try {
            FileWriter writer = new FileWriter("student.txt");
            for (int i = 0; i < students.size(); i++) {
                writer.write(students.get(i).getName() + "," +
                            students.get(i).getMath() + "," +
                            students.get(i).getEnglish() + "," +
                            students.get(i).getScience() + "\n");
            }
            writer.close();

        } catch (IOException e) {
            System.out.println("Invalid input");
        }
    }

    public static void loadStudent() {
        try {
            students.clear();
            Scanner reader = new Scanner(new File("student.txt"));

            while (reader.hasNextLine()) {
                String line = reader.nextLine();
                String[] data = line.split(",");

                Student student = new Student(
                    data[0],
                    Double.parseDouble(data[1]),
                    Double.parseDouble(data[2]),
                    Double.parseDouble(data[3]));

                students.add(student);
            }

            reader.close();

        } catch(IOException e) {
            System.out.println("File not Found");
        }
    }





    public static void main(String[] args) {

        loadStudent();

        int choice = 0;

        do {
            menu();
            System.out.print("Enter your choice: ");
            choice = input.nextInt();
            input.nextLine();


            switch (choice) {
                case 1:
                    addStudent();
                    break;
                    
                case 2:
                    viewStudents();
                    break;

                case 3:
                    searchStudent();
                    break;

                case 4:
                    highestAvg();
                        break;

                case 5:
                    lowestAvg();
                    break;

                case 6:
                    editStudent();
                    break;      
                    
                case 7:
                    saveStudents();
                    System.out.println("Student has been saved!");
                    System.out.print("Thank you for using Student Management System!");
                    break;
                            
                default:
                    System.out.println("Invalid input");
                    break;
                }

            } while (choice != 7);
            
            
            
            input.close();
        
    }
}
