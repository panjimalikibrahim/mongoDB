const { error } = require('console');
const { MongoClient, ObjectID } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';
const dbName = 'wpu';

const client = new MongoClient(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

client.connect((error, client) => {
    if (error) {
        return console.log('koneksi gagal');
    }

    // pilih database
    const db = client.db(dbName);

    // menambahkan 1 data ke collection mahasiswa
    // db.collection('mahasiswa').insertOne(
    //     {
    //         nama: 'erik',
    //         email: 'erik@gmail.com'
    //     }, 
    //     (error, result) => {
    //         if(error) {
    //             return console.log('gagal menambahkan data!');
    //         }
    //         console.log(result);
    //     }
    // )

    
    // menambahkan lebih dari 1 data
    // db.collection('mahasiswa').insertMany(
    //     [
    //         {
    //             nama: 'erik',
    //             email: 'erik@gmail.com'
    //         },
    //         {
    //             nama: 'jona',
    //             email: 'jona@gmail.com'
    //         },
    //     ],
    //     (error, result) => {
    //         if(error) {
    //             return console.log('data gagal di tambahkan!');
    //         }
    //         console.log(result);
    //     }
    // )



    // // menampilkan semua data yang ada di collection 'mahasiswa'
    // console.log(
    //     db
    //         .collection('mahasiswa')
    //         .find()
    //         .toArray((error, result) => {
    //             console.log(result);
    //         })
    // );



    // menampilkan data berdasarkan kriteria yang ada di collection 'mahasiswa'
    // console.log(
    //     db
    //         .collection('mahasiswa')
    //         .find({ _id: ObjectID('68b3005d8b408441d4240744')})
    //         .toArray((error, result) => {
    //             console.log(result);
    //         })
    // );


    // mengubah data berdasarkan id
    // const updatePromise = db.collection('mahasiswa').updateOne(
    //     {
    //         _id: ObjectID('68b3005d8b408441d4240744')
    //     },
    //     {
    //         $set: {
    //             email: 'jona@yahoo.com',
    //         },
    //     }
    // );

    // updatePromise.then((result) => {
    //     console.log(result);
    // }).catch((error) => {
    //     console.log(error);
    // });



    // mengubah data lebih dari 1, berdasarkan kriteria
    // db.collection('mahasiswa').updateMany(
    //     {
    //         nama: 'jona'
    //     },
    //     {
    //         $set: {
    //             nama: 'jona doang',
    //         }
    //     }
    // )



    // menghapus 1 data 
    // db.collection('mahasiswa').deleteOne(
    //     {
    //         _id: ObjectID('68b3005d8b408441d4240744')
    //     }
    // ).then((result) => {
    //     console.log(result);
    // }).catch((error) => {
    //     console.log(error);
    // });



    // menghapus lebih dari 1 data 
    db.collection('mahasiswa')
    .deleteMany(
        {
            nama: 'erik',
        }
    ).then((result) => {
        console.log(result);
    }).catch((error) => {
        console.log(error);
    });
});