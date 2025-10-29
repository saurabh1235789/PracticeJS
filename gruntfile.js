module.exports = function(grunt) {


    // configure tasks
    grunt.initConfig({
        uglify: {
            target: {
                files:{
                    'dist/app.min.js': ['src/app.js']
                }
            }
        },

        //Configure a task to minify CSS files
        cssmin: {
            target: {
                files:[{
                    expand: true,
                    cwd: 'src',
                    src: ['*.css', '!*.min.css'],
                    dest: 'dist',
                    ext: '.min.css'
                }]
            }
        }
    });

    // load the plugin that provides the "uglify" task
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-cssmin');

    // default task(s)
    grunt.registerTask('default', ['uglify','cssmin']);
}