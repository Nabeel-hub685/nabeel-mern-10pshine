import chai from 'chai';
import chaiHttp from 'chai-http';
import app from '../index.js';

const { expect } = chai;
chai.use(chaiHttp);

describe('Auth Controller Tests', () => {
    describe('POST /create-account', () => {
        it('should register a new user successfully', (done) => {
            const newUser = {
                username: `Nabeel${Math.random()} Test`, //
                email: `test_${Date.now()}@gmail.com`, 
                password: "password123"
            };

            chai.request(app)
                .post('/create-account')
                .send(newUser)
                .end((err, res) => {
                    expect(res).to.have.status(201); //
                    expect(res.body).to.have.property('accessToken');
                    expect(res.body.error).to.be.false;
                    done();
                });
        });

        it('should fail if username is missing', (done) => {
            const invalidUser = {
                email: "test@gmail.com",
                password: "password123"
            };
            chai.request(app)
                .post('/create-account')
                .send(invalidUser)
                .end((err, res) => {
                    expect(res).to.have.status(400); //
                    expect(res.body.message).to.equal("Full name is required!"); //
                    done();
                });
        });

        it('should fail if email is already registered', (done) => {
    const existingUser = {
        username: "Duplicate User",
        email: "test@gmail.com", // Ye email wahi rakhen jo pehle test mein use kiya
        password: "password123"
    };
    chai.request(app)
        .post('/create-account')
        .send(existingUser)
        .end((err, res) => {
            expect(res).to.have.status(400);
            expect(res.body.message).to.equal("User already exists with this email!");
            done();
        });
});
    });

   describe('POST /login', () => {
    let loginEmail;
    const password = "password123";

    
    before(function(done) {
        this.timeout(5000); // 5 seconds ka time de rahay hain DB connection ke liye
        loginEmail = `user_${Date.now()}@test.com`;
        
        const testAccount = {
            username: `User_${Math.floor(Math.random() * 1000)}`,
            email: loginEmail,
            password: password
        };

        chai.request(app)
            .post('/create-account')
            .send(testAccount)
            .end((err, res) => {
                // Ensure register success ho gaya
                if (res.status === 201) {
                    done();
                } else {
                    done(new Error("Setup failed: User could not be created for login test"));
                }
            });
    });

    it('should login successfully with valid credentials', (done) => {
        chai.request(app)
            .post('/login')
            .send({
                email: loginEmail,
                password: password
            })
            .end((err, res) => {
                expect(res).to.have.status(200);
                expect(res.body).to.have.property('accessToken');
                expect(res.body.message).to.equal("Login Successful!");
                done();
            });
    });

    it('should fail with incorrect password', (done) => {
        chai.request(app)
            .post('/login')
            .send({
                email: loginEmail,
                password: "wrong_password"
            })
            .end((err, res) => {
                expect(res).to.have.status(401);
                expect(res.body.message).to.equal("Invalid email or password!");
                done();
            });
    });

    it('should fail if user does not exist', (done) => {
        chai.request(app)
            .post('/login')
            .send({
                email: "fakeuser@notfound.com",
                password: "anypassword"
            })
            .end((err, res) => {
                expect(res).to.have.status(401);
                expect(res.body.message).to.equal("User not found!");
                done();
            });
    });
});
});

// 13. Get User Details
    describe('GET /get-user', () => {
        it('should fetch logged-in user details', (done) => {
            chai.request(app)
                .get('/get-user')
                .set('Authorization', `Bearer ${token}`)
                .end((err, res) => {
                    expect(res).to.have.status(200);
                    expect(res.body.user).to.have.property('email', staticUser.email);
                    done();
                });
        });
    });

    // 14. Update Profile
    describe('PUT /update-profile', () => {
        it('should update user profile successfully', (done) => {
            chai.request(app)
                .put('/update-profile')
                .set('Authorization', `Bearer ${token}`)
                .send({ username: "Nabeel Updated" })
                .end((err, res) => {
                    expect(res).to.have.status(200);
                    expect(res.body.message).to.equal("Profile updated successfully!");
                    done();
                });
        });
    });