public class Student {

    private String name;
    private double math;
    private double english;
    private double science;

    // Constructor + Setter
    public Student(String name, double math, double english, double science) {
        this.name = name;
        setMath(math);
        setEnglish(english);
        setScience(science);

    }

    // Getter
    public String getName() {
        return name;
    }

    public double getMath() {
        return math;
    }

    public double getEnglish() {
        return english;
    }

    public double getScience() {
        return science;
    }






    // Validation of Grades and Names
    public void setName(String name) {
        if (name != null && !name.trim().isEmpty()) {
            this.name = name;
        } else {
            System.out.println("Invalid Name!");
        }
        
    }

    public void setMath(double math) {
        if(math >= 0 && math <= 100) {
            this.math = math;
        } else {
            System.out.println("Invalid Grade!");
        }
    }
    
    public void setEnglish(double english) {
        if(math >= 0 && math <= 100) {
            this.english = english;
        } else {
            System.out.println("Invalid Grade!");
        }
    }

    public void setScience(double science) {
        if(math >= 0 && math <= 100) {
            this.science = science;
        } else {
            System.out.println("Invalid Grade!");
        }
    }






    // Calculate average and get remark
    public double calculateAvg() {
        return (math + english + science) / 3;
    }

    public String getRemark() {
        double avg = calculateAvg();
        if (avg == 100) {
            return "Perfect Score!";

        } else if (avg >= 90) {
            return "Excellent";

        } else if (avg >= 75) {
            return "Passed";

        } else {
            return "Failed";
        }
    }








    public void viewStudent() {
        System.out.println("Name: " + name);
        System.out.println("Math: " + math);
        System.out.println("English: " + english);
        System.out.println("Science: " + science);
        System.out.println("Average: " + String.format("%.2f", calculateAvg()));

    }


}