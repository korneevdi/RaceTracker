package com.racetracker.participant;

import jakarta.persistence.*;

@Entity
@Table(name = "participants")
public class Participant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "first_name", nullable = false, length = 100)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 100)
    private String lastName;

    @Enumerated(EnumType.STRING)
    @Column(name = "sex", nullable = false, length = 6)
    private Sex sex;

    @Column(name = "email", nullable = false, unique = true)
    private String email;

    @Column(name = "club", length = 150)
    private String club;

    @Column(name = "country", nullable = false, length = 50)
    private String country;

    protected Participant() {
    }

    public Participant(
            String firstName,
            String lastName,
            Sex sex,
            String email,
            String club,
            String country
    ) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.sex = sex;
        this.email = email;
        this.club = club;
        this.country = country;
    }

    public Long getId() {
        return id;
    }

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public Sex getSex() {
        return sex;
    }

    public String getEmail() {
        return email;
    }

    public String getClub() {
        return club;
    }

    public String getCountry() {
        return country;
    }
}
