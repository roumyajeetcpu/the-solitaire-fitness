import zipfile
import os

def zip_files(output_filename):
    with zipfile.ZipFile(output_filename, 'w', zipfile.ZIP_DEFLATED) as zipf:
        # Add files in current directory
        for file in os.listdir('.'):
            if file.endswith(('.html', '.css', '.js')) and os.path.isfile(file):
                 zipf.write(file)
        
        # Add assets folder content - explicit forward slash handling
        if os.path.exists('assets'):
            for root, dirs, files in os.walk('assets'):
                for file in files:
                    file_path = os.path.join(root, file)
                    # Force forward slashes for the archive name
                    arcname = file_path.replace(os.sep, '/')
                    zipf.write(file_path, arcname)

if __name__ == "__main__":
    zip_files('the-solitaire-fitness.zip')
    print("Created the-solitaire-fitness.zip with clean paths.")
