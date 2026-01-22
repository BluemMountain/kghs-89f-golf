/* kghs-89f-golf 전용 갤러리 로직 */
const SUPABASE_URL = 'https://원우님의-프로젝트-주소.supabase.co'; // 여기를 원래 주소로 유지
const SUPABASE_KEY = '원우님의-원래-익명-키'; // 여기도 원래 키로 유지

const { createClient } = supabase;
const _supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// 1. 게시글 불러오기 (kghs 전용 테이블 사용)
async function fetchPosts() {
    const { data, error } = await _supabase
        .from('gallery_posts_kghs') // kghs 전용 테이블!!
        .select('*')
        .order('created_at', { ascending: false });
    
    if (error) console.error('Error:', error);
    return data;
}

// 2. 사진 업로드 (kghs 전용 폴더 사용)
async function uploadImage(file) {
    const fileName = `kghs_photos/${Date.now()}_${file.name}`; // kghs 폴더로 저장!!
    const { data, error } = await _supabase.storage
        .from('gallery_images')
        .upload(fileName, file);

    if (error) throw error;
    
    // 이미지 공개 URL 가져오기
    const { data: urlData } = _supabase.storage
        .from('gallery_images')
        .getPublicUrl(fileName);
        
    return urlData.publicUrl;
}

// 3. 게시글 저장 (kghs 전용 테이블 사용)
async function createPost(title, content, imageUrl, author) {
    const { error } = await _supabase
        .from('gallery_posts_kghs') // kghs 전용 테이블!!
        .insert([{ title, content, image_url: imageUrl, author_name: author }]);
        
    if (error) throw error;
}
