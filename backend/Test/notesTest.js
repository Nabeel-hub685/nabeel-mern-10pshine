import 'dotenv/config';
import chai from 'chai';
import chaiHttp from 'chai-http';
import app from '../index.js';

const { expect } = chai;
chai.use(chaiHttp);

describe('Notes Controller Full Tests (Static Pattern)', () => {
    let token;
    let noteId; // Ek note ki ID save karenge baaqi tests ke liye

    const staticUser = {
        email: "EEEEE@gmail.com", // Jo aapke DB mein mil gaya
        password: "hamdan15@#"
    };

    before(async function() {
        this.timeout(10000);
        // Step: Login karke token hasil karna
        const res = await chai.request(app).post('/login').send(staticUser);
        token = res.body.accessToken;
    });

    // 1. Add Note Test
    describe('POST /add-note', () => {
        it('should add a new note successfully', (done) => {
            chai.request(app)
                .post('/add-note')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    title: "Static Internship Note",
                    content: "This is a test note for 10Pearls Shine",
                    tags: ["work", "test"]
                })
                .end((err, res) => {
                    expect(res).to.have.status(201);
                    expect(res.body.newNote).to.have.property('_id');
                    noteId = res.body.newNote._id; // ID save karli delete ke liye
                    done();
                });
        });
    });

    // 2. Get All Notes Test
    describe('GET /get-all-notes', () => {
        it('should fetch all notes for the user', (done) => {
            chai.request(app)
                .get('/get-all-notes')
                .set('Authorization', `Bearer ${token}`)
                .end((err, res) => {
                    expect(res).to.have.status(200);
                    expect(res.body.notes).to.be.an('array');
                    done();
                });
        });
    });

    // 3. Search Notes Test
    describe('GET /search-notes', () => {
        it('should return matching notes for a query', (done) => {
            chai.request(app)
                .get('/search-notes')
                .query({ search: 'Internship' }) // Search query
                .set('Authorization', `Bearer ${token}`)
                .end((err, res) => {
                    expect(res).to.have.status(200);
                    expect(res.body.notes).to.be.an('array');
                    done();
                });
        });
    });


    
    // ... existing before hook and other tests ...

        // 6. Update Pin Status Test

     describe('PUT /update-pin-status/:noteId', () => {
        it('should toggle the pin status of the note', (done) => {
            chai.request(app)
                .put(`/update-pin-status/${noteId}`)
                .set('Authorization', `Bearer ${token}`)
                .send({ isPinned: true })
                .end((err, res) => {
                    expect(res).to.have.status(200);
                    expect(res.body.note).to.have.property('isPinned', true);
                    done();
                });
        });
    });

    // 5. Edit Note Test
    describe('PUT /edit-note/:noteId', () => {
        it('should update the note details successfully', (done) => {
            chai.request(app)
                .put(`/edit-note/${noteId}`) // noteId add-note se mil rahi hai
                .set('Authorization', `Bearer ${token}`)
                .send({
                    title: "Updated Title",
                    content: "Updated content for testing"
                })
                .end((err, res) => {
                    expect(res).to.have.status(200);
                    expect(res.body.note).to.have.property('title', "Updated Title");
                    done();
                });
        });
    });


   

    //delete note
    describe('DELETE /delete-note/:noteId', () => {
        it('should delete the note successfully', (done) => {
            chai.request(app)
                .delete(`/delete-note/${noteId}`)
                .set('Authorization', `Bearer ${token}`)
                .end((err, res) => {
                    expect(res).to.have.status(200);
                    expect(res.body.message).to.equal("Note deleted successfully!");
                    done();
                });
        });
    });

});