<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { vReveal } from '@/directives/reveal'

const route = useRoute()
const router = useRouter()

const goToHome = (): void => {
  router.push('/')
}

// Kategori disamakan dengan kartu di section Portfolio,
// supaya klik "Minisoccer", "Futsal", dst. langsung membuka kategori yang benar.
type Category =
  | 'all'
  | 'LIGA 1'
  | 'LIGA 2'
  | 'LIGA 3'
  | 'LIGA 4'
  | 'Kompetisi Lokal'
  | 'Minisoccer'
  | 'Futsal'
  | 'Padel & Tenis'
  | 'event'
  | 'portrait'

interface GalleryItem {
  id: number
  image: string
  title: string
  category: Exclude<Category, 'all'>
  location: string
  description: string
  size: string
}

const activeCategory = ref<Category>('all')
const selectedIndex = ref<number | null>(null)

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Liga 1', value: 'LIGA 1' },
  { label: 'Liga 2', value: 'LIGA 2' },
  { label: 'Liga 3', value: 'LIGA 3' },
  { label: 'Liga 4', value: 'LIGA 4' },
  { label: 'Kompetisi Lokal', value: 'Kompetisi Lokal' },
  { label: 'Minisoccer', value: 'Minisoccer' },
  { label: 'Futsal', value: 'Futsal' },
  { label: 'Padel & Tenis', value: 'Padel & Tenis' },
  { label: 'Event', value: 'event' },
  { label: 'Portrait', value: 'portrait' },
]

const galleryItems: GalleryItem[] = [
  // ==================== LIGA 1 ====================
  { id: 1001, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(2%20of%2072).jpg?updatedAt=1795874745214&tr=w-1400,q-80', title: 'Persija #01', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1002, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(3%20of%2072).jpg?updatedAt=1795874761463&tr=w-1400,q-80', title: 'Persija #02', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1003, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(4%20of%2072).jpg?updatedAt=1795874767627&tr=w-1400,q-80', title: 'Persija #03', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1004, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(7%20of%2072).jpg?updatedAt=1795874771585&tr=w-1400,q-80', title: 'Persija #04', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1005, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(10%20of%2072).jpg?updatedAt=1795874757429&tr=w-1400,q-80', title: 'Persija #05', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1006, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(12%20of%2072).jpg?updatedAt=1795874752260&tr=w-1400,q-80', title: 'Persija #06', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1007, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(14%20of%2072).jpg?updatedAt=1795874752624&tr=w-1400,q-80', title: 'Persija #07', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1008, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(17%20of%2072).jpg?updatedAt=1795874746800&tr=w-1400,q-80', title: 'Persija #08', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1009, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(19%20of%2072).jpg?updatedAt=1795874757289&tr=w-1400,q-80', title: 'Persija #09', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1010, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(21%20of%2072).jpg?updatedAt=1795874748109&tr=w-1400,q-80', title: 'Persija #10', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1011, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(22%20of%2072).jpg?updatedAt=1795874747315&tr=w-1400,q-80', title: 'Persija #11', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1012, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(24%20of%2072).jpg?updatedAt=1795874757839&tr=w-1400,q-80', title: 'Persija #12', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1013, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(25%20of%2072).jpg?updatedAt=1795874771365&tr=w-1400,q-80', title: 'Persija #13', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1014, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(26%20of%2072).jpg?updatedAt=1795874747955&tr=w-1400,q-80', title: 'Persija #14', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1015, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(28%20of%2072).jpg?updatedAt=1795874747139&tr=w-1400,q-80', title: 'Persija #15', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1016, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(29%20of%2072).jpg?updatedAt=1795874762553&tr=w-1400,q-80', title: 'Persija #16', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1017, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(30%20of%2072).jpg?updatedAt=1795874778524&tr=w-1400,q-80', title: 'Persija #17', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1018, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(33%20of%2072).jpg?updatedAt=1795874750191&tr=w-1400,q-80', title: 'Persija #18', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1019, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(38%20of%2072).jpg?updatedAt=1795874765990&tr=w-1400,q-80', title: 'Persija #19', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1020, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(40%20of%2072).jpg?updatedAt=1795874751388&tr=w-1400,q-80', title: 'Persija #20', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1021, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(41%20of%2072).jpg?updatedAt=1795874767981&tr=w-1400,q-80', title: 'Persija #21', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1022, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(42%20of%2072).jpg?updatedAt=1795874779384&tr=w-1400,q-80', title: 'Persija #22', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1023, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(43%20of%2072).jpg?updatedAt=1795874761196&tr=w-1400,q-80', title: 'Persija #23', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1024, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(44%20of%2072).jpg?updatedAt=1795874756160&tr=w-1400,q-80', title: 'Persija #24', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1025, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(45%20of%2072).jpg?updatedAt=1795874774871&tr=w-1400,q-80', title: 'Persija #25', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1026, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(46%20of%2072).jpg?updatedAt=1795874774552&tr=w-1400,q-80', title: 'Persija #26', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1027, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(47%20of%2072).jpg?updatedAt=1795874780746&tr=w-1400,q-80', title: 'Persija #27', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1028, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(51%20of%2072).jpg?updatedAt=1795874775417&tr=w-1400,q-80', title: 'Persija #28', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1029, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(53%20of%2072).jpg?updatedAt=1795874781386&tr=w-1400,q-80', title: 'Persija #29', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1030, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(54%20of%2072).jpg?updatedAt=1795874761648&tr=w-1400,q-80', title: 'Persija #30', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1031, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(55%20of%2072).jpg?updatedAt=1795874763497&tr=w-1400,q-80', title: 'Persija #31', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1032, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(57%20of%2072).jpg?updatedAt=1795874759728&tr=w-1400,q-80', title: 'Persija #32', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1033, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(58%20of%2072).jpg?updatedAt=1795874762428&tr=w-1400,q-80', title: 'Persija #33', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1034, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(60%20of%2072).jpg?updatedAt=1795874758927&tr=w-1400,q-80', title: 'Persija #34', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1035, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(61%20of%2072).jpg?updatedAt=1795874783583&tr=w-1400,q-80', title: 'Persija #35', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1036, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(62%20of%2072).jpg?updatedAt=1795874765953&tr=w-1400,q-80', title: 'Persija #36', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1037, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(63%20of%2072).jpg?updatedAt=1795874773308&tr=w-1400,q-80', title: 'Persija #37', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1038, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(65%20of%2072).jpg?updatedAt=1795874785645&tr=w-1400,q-80', title: 'Persija #38', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1039, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(68%20of%2072).jpg?updatedAt=1795874786502&tr=w-1400,q-80', title: 'Persija #39', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1040, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(69%20of%2072).jpg?updatedAt=1795874768305&tr=w-1400,q-80', title: 'Persija #40', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1041, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Persija%20(70%20of%2072).jpg?updatedAt=1795874776796&tr=w-1400,q-80', title: 'Persija #41', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1042, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(1%20of%2014).jpg?updatedAt=1795874683232&tr=w-1400,q-80', title: 'Persebaya #01', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1043, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_psby%20(1%20of%201).jpg?updatedAt=1795874659323&tr=w-1400,q-80', title: 'Persebaya #02', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1044, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(2%20of%2014).jpg?updatedAt=1795874687311&tr=w-1400,q-80', title: 'Persebaya #03', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1045, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(3%20of%2014).jpg?updatedAt=1795874683045&tr=w-1400,q-80', title: 'Persebaya #04', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1046, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(4%20of%2014).jpg?updatedAt=1795874664715&tr=w-1400,q-80', title: 'Persebaya #05', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1047, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(5%20of%2014).jpg?updatedAt=1795874660588&tr=w-1400,q-80', title: 'Persebaya #06', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1048, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(6%20of%2014).jpg?updatedAt=1795874680901&tr=w-1400,q-80', title: 'Persebaya #07', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1049, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(7%20of%2014).jpg?updatedAt=1795874673777&tr=w-1400,q-80', title: 'Persebaya #08', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1050, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(8%20of%2014).jpg?updatedAt=1795874685399&tr=w-1400,q-80', title: 'Persebaya #09', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1051, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(9%20of%2014).jpg?updatedAt=1795874678338&tr=w-1400,q-80', title: 'Persebaya #10', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1052, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(10%20of%2014).jpg?updatedAt=1795874665914&tr=w-1400,q-80', title: 'Persebaya #11', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1053, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(11%20of%2014).jpg?updatedAt=1795874661372&tr=w-1400,q-80', title: 'Persebaya #12', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1054, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(12%20of%2014).jpg?updatedAt=1795874667036&tr=w-1400,q-80', title: 'Persebaya #13', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1055, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(13%20of%2014).jpg?updatedAt=1795874685697&tr=w-1400,q-80', title: 'Persebaya #14', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1056, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20(14%20of%2014).jpg?updatedAt=1795874658680&tr=w-1400,q-80', title: 'Persebaya #15', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1057, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20Cont%20(1%20of%208).jpg?updatedAt=1795874679845&tr=w-1400,q-80', title: 'Persebaya #16', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1058, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20Cont%20(2%20of%208).jpg?updatedAt=1795874657984&tr=w-1400,q-80', title: 'Persebaya #17', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1059, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20Cont%20(3%20of%208).jpg?updatedAt=1795874652405&tr=w-1400,q-80', title: 'Persebaya #18', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1060, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20Cont%20(4%20of%208).jpg?updatedAt=1795874660030&tr=w-1400,q-80', title: 'Persebaya #19', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1061, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20Cont%20(5%20of%208).jpg?updatedAt=1795874685008&tr=w-1400,q-80', title: 'Persebaya #20', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1062, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20Cont%20(6%20of%208).jpg?updatedAt=1795874681459&tr=w-1400,q-80', title: 'Persebaya #21', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1063, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20Cont%20(7%20of%208).jpg?updatedAt=1795874654836&tr=w-1400,q-80', title: 'Persebaya #22', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1064, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20Cont%20(8%20of%208).jpg?updatedAt=1795874672279&tr=w-1400,q-80', title: 'Persebaya #23', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1065, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20rivera%20(1%20of%203).jpg?updatedAt=1795874672966&tr=w-1400,q-80', title: 'Persebaya #24', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1066, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20rivera%20(2%20of%203).jpg?updatedAt=1795874675315&tr=w-1400,q-80', title: 'Persebaya #25', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1067, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_PSBY%20rivera%20(3%20of%203).jpg?updatedAt=1795874681626&tr=w-1400,q-80', title: 'Persebaya #26', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1068, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_psby1%20(1%20of%201).jpg?updatedAt=1795874673995&tr=w-1400,q-80', title: 'Persebaya #27', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1069, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_psby2%20(1%20of%201).jpg?updatedAt=1795874677241&tr=w-1400,q-80', title: 'Persebaya #28', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1070, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_psby3%20(1%20of%201).jpg?updatedAt=1795874691876&tr=w-1400,q-80', title: 'Persebaya #29', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1071, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_psby4%20(1%20of%201).jpg?updatedAt=1795874681309&tr=w-1400,q-80', title: 'Persebaya #30', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1072, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_psby5%20(1%20of%201).jpg?updatedAt=1795874660349&tr=w-1400,q-80', title: 'Persebaya #31', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1073, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_UP%20(1%20of%201)-2.jpg?updatedAt=1795874783874&tr=w-1400,q-80', title: 'UP #01', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1074, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_UP%20(1%20of%203).jpg?updatedAt=1795874776170&tr=w-1400,q-80', title: 'UP #02', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1075, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_UP%20(1%20of%201).jpg?updatedAt=1795874769431&tr=w-1400,q-80', title: 'UP #03', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1076, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_UP%20(2%20of%203).jpg?updatedAt=1795874762319&tr=w-1400,q-80', title: 'UP #04', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1077, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_UP%20(3%20of%203).jpg?updatedAt=1795874770984&tr=w-1400,q-80', title: 'UP #05', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1078, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Ridho%20(1%20of%201).jpg?updatedAt=1795874751078&tr=w-1400,q-80', title: 'Ridho #01', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1079, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(1%20of%201).jpg?updatedAt=1795874647014&tr=w-1400,q-80', title: 'Match Moment #01', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1080, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(2%20of%201).jpg?updatedAt=1795874653305&tr=w-1400,q-80', title: 'Match Moment #02', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1081, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(4%20of%201).jpg?updatedAt=1795874650571&tr=w-1400,q-80', title: 'Match Moment #03', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1082, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(5%20of%201).jpg?updatedAt=1795874653592&tr=w-1400,q-80', title: 'Match Moment #04', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1083, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(6%20of%201).jpg?updatedAt=1795874676410&tr=w-1400,q-80', title: 'Match Moment #05', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1084, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(7%20of%201).jpg?updatedAt=1795874651645&tr=w-1400,q-80', title: 'Match Moment #06', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1085, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(8%20of%201).jpg?updatedAt=1795874653533&tr=w-1400,q-80', title: 'Match Moment #07', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1086, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(9%20of%201).jpg?updatedAt=1795874686601&tr=w-1400,q-80', title: 'Match Moment #08', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1087, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(10%20of%201).jpg?updatedAt=1795874650428&tr=w-1400,q-80', title: 'Match Moment #09', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1088, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(11%20of%201).jpg?updatedAt=1795874648493&tr=w-1400,q-80', title: 'Match Moment #10', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1089, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(13%20of%201).jpg?updatedAt=1795874683575&tr=w-1400,q-80', title: 'Match Moment #11', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1090, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(14%20of%201).jpg?updatedAt=1795874676032&tr=w-1400,q-80', title: 'Match Moment #12', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1091, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(15%20of%201).jpg?updatedAt=1795874682828&tr=w-1400,q-80', title: 'Match Moment #13', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1092, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(16%20of%201).jpg?updatedAt=1795874666105&tr=w-1400,q-80', title: 'Match Moment #14', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1093, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(17%20of%201).jpg?updatedAt=1795874651377&tr=w-1400,q-80', title: 'Match Moment #15', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1094, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(18%20of%201).jpg?updatedAt=1795874658239&tr=w-1400,q-80', title: 'Match Moment #16', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1095, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(19%20of%201).jpg?updatedAt=1795874656386&tr=w-1400,q-80', title: 'Match Moment #17', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1096, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(20%20of%201).jpg?updatedAt=1795874665910&tr=w-1400,q-80', title: 'Match Moment #18', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1097, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(21%20of%201).jpg?updatedAt=1795874658506&tr=w-1400,q-80', title: 'Match Moment #19', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1098, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(22%20of%201).jpg?updatedAt=1795874691579&tr=w-1400,q-80', title: 'Match Moment #20', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1099, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(23%20of%201).jpg?updatedAt=1795874668892&tr=w-1400,q-80', title: 'Match Moment #21', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: 'row-span-2' },
  { id: 1100, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(24%20of%201).jpg?updatedAt=1795874659388&tr=w-1400,q-80', title: 'Match Moment #22', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },
  { id: 1101, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga1/MyHome_Nikon%20(25%20of%202).jpg?updatedAt=1795874672646&tr=w-1400,q-80', title: 'Match Moment #23', category: 'LIGA 1', location: 'BRI Superleague', description: 'Dokumentasi pertandingan BRI Superleague.', size: '' },


  // ==================== LIGA 2 ====================
  { id: 2001, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(1%20of%2026).jpg?updatedAt=1794987462552&tr=w-1400,q-80', title: 'Deltras #01', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: 'row-span-2' },
  { id: 2002, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(2%20of%2026).jpg?updatedAt=1794987463502&tr=w-1400,q-80', title: 'Deltras #02', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2003, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(3%20of%2026).jpg?updatedAt=1794987463274&tr=w-1400,q-80', title: 'Deltras #03', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2004, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(4%20of%2026).jpg?updatedAt=1794987464208&tr=w-1400,q-80', title: 'Deltras #04', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2005, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(5%20of%2026).jpg?updatedAt=1794987464163&tr=w-1400,q-80', title: 'Deltras #05', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2006, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(6%20of%2026).jpg?updatedAt=1794987446016&tr=w-1400,q-80', title: 'Deltras #06', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2007, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(7%20of%2026).jpg?updatedAt=1794987439064&tr=w-1400,q-80', title: 'Deltras #07', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2008, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(8%20of%2026).jpg?updatedAt=1794987457708&tr=w-1400,q-80', title: 'Deltras #08', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: 'row-span-2' },
  { id: 2009, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(9%20of%2026).jpg?updatedAt=1794987461320&tr=w-1400,q-80', title: 'Deltras #09', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2010, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(10%20of%2026).jpg?updatedAt=1794987380669&tr=w-1400,q-80', title: 'Deltras #10', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2011, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(11%20of%2026).jpg?updatedAt=1794987394597&tr=w-1400,q-80', title: 'Deltras #11', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2012, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(12%20of%2026).jpg?updatedAt=1794987408467&tr=w-1400,q-80', title: 'Deltras #12', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2013, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(13%20of%2026).jpg?updatedAt=1794987381779&tr=w-1400,q-80', title: 'Deltras #13', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2014, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(14%20of%2026).jpg?updatedAt=1794987455908&tr=w-1400,q-80', title: 'Deltras #14', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2015, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(15%20of%2026).jpg?updatedAt=1794987465781&tr=w-1400,q-80', title: 'Deltras #15', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: 'row-span-2' },
  { id: 2016, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(16%20of%2026).jpg?updatedAt=1794987463538&tr=w-1400,q-80', title: 'Deltras #16', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2017, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(17%20of%2026).jpg?updatedAt=1794987402197&tr=w-1400,q-80', title: 'Deltras #17', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2018, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(18%20of%2026).jpg?updatedAt=1794987456321&tr=w-1400,q-80', title: 'Deltras #18', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2019, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(19%20of%2026).jpg?updatedAt=1794987449110&tr=w-1400,q-80', title: 'Deltras #19', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2020, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(20%20of%2026).jpg?updatedAt=1794987431752&tr=w-1400,q-80', title: 'Deltras #20', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2021, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(21%20of%2026).jpg?updatedAt=1794987464152&tr=w-1400,q-80', title: 'Deltras #21', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2022, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(22%20of%2026).jpg?updatedAt=1794987450334&tr=w-1400,q-80', title: 'Deltras #22', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: 'row-span-2' },
  { id: 2023, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(23%20of%2026).jpg?updatedAt=1794987464580&tr=w-1400,q-80', title: 'Deltras #23', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2024, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(24%20of%2026).jpg?updatedAt=1794987461393&tr=w-1400,q-80', title: 'Deltras #24', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2025, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(25%20of%2026).jpg?updatedAt=1794987456176&tr=w-1400,q-80', title: 'Deltras #25', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },
  { id: 2026, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/Liga%202/LIGA%202/DELTRAS%20(26%20of%2026).jpg?updatedAt=1794987463529&tr=w-1400,q-80', title: 'Deltras #26', category: 'LIGA 2', location: 'Pegadaian Championship', description: 'Dokumentasi pertandingan Pegadaian Championship.', size: '' },


  // ==================== LIGA 3 ====================
  { id: 3001, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga3/LIGA%203%20(1%20of%2013).jpg?updatedAt=1795874368795&tr=w-1400,q-80', title: 'Liga Nusantara #01', category: 'LIGA 3', location: 'PNM Liga Nusantara', description: 'Dokumentasi pertandingan PNM Liga Nusantara.', size: 'row-span-2' },
  { id: 3002, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga3/LIGA%203%20(2%20of%2013).jpg?updatedAt=1795874366995&tr=w-1400,q-80', title: 'Liga Nusantara #02', category: 'LIGA 3', location: 'PNM Liga Nusantara', description: 'Dokumentasi pertandingan PNM Liga Nusantara.', size: '' },
  { id: 3003, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga3/LIGA%203%20(3%20of%2013).jpg?updatedAt=1795874373550&tr=w-1400,q-80', title: 'Liga Nusantara #03', category: 'LIGA 3', location: 'PNM Liga Nusantara', description: 'Dokumentasi pertandingan PNM Liga Nusantara.', size: '' },
  { id: 3004, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga3/LIGA%203%20(4%20of%2013).jpg?updatedAt=1795874365098&tr=w-1400,q-80', title: 'Liga Nusantara #04', category: 'LIGA 3', location: 'PNM Liga Nusantara', description: 'Dokumentasi pertandingan PNM Liga Nusantara.', size: '' },
  { id: 3005, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga3/LIGA%203%20(5%20of%2013).jpg?updatedAt=1795874370000&tr=w-1400,q-80', title: 'Liga Nusantara #05', category: 'LIGA 3', location: 'PNM Liga Nusantara', description: 'Dokumentasi pertandingan PNM Liga Nusantara.', size: '' },
  { id: 3006, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga3/LIGA%203%20(6%20of%2013).jpg?updatedAt=1795874365596&tr=w-1400,q-80', title: 'Liga Nusantara #06', category: 'LIGA 3', location: 'PNM Liga Nusantara', description: 'Dokumentasi pertandingan PNM Liga Nusantara.', size: '' },
  { id: 3007, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga3/LIGA%203%20(7%20of%2013).jpg?updatedAt=1795874367386&tr=w-1400,q-80', title: 'Liga Nusantara #07', category: 'LIGA 3', location: 'PNM Liga Nusantara', description: 'Dokumentasi pertandingan PNM Liga Nusantara.', size: '' },
  { id: 3008, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga3/LIGA%203%20(8%20of%2013).jpg?updatedAt=1795874368326&tr=w-1400,q-80', title: 'Liga Nusantara #08', category: 'LIGA 3', location: 'PNM Liga Nusantara', description: 'Dokumentasi pertandingan PNM Liga Nusantara.', size: 'row-span-2' },
  { id: 3009, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga3/LIGA%203%20(9%20of%2013).jpg?updatedAt=1795874370460&tr=w-1400,q-80', title: 'Liga Nusantara #09', category: 'LIGA 3', location: 'PNM Liga Nusantara', description: 'Dokumentasi pertandingan PNM Liga Nusantara.', size: '' },
  { id: 3010, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga3/LIGA%203%20(10%20of%2013).jpg?updatedAt=1795874372903&tr=w-1400,q-80', title: 'Liga Nusantara #10', category: 'LIGA 3', location: 'PNM Liga Nusantara', description: 'Dokumentasi pertandingan PNM Liga Nusantara.', size: '' },
  { id: 3011, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga3/LIGA%203%20(11%20of%2013).jpg?updatedAt=1795874367363&tr=w-1400,q-80', title: 'Liga Nusantara #11', category: 'LIGA 3', location: 'PNM Liga Nusantara', description: 'Dokumentasi pertandingan PNM Liga Nusantara.', size: '' },
  { id: 3012, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga3/LIGA%203%20(12%20of%2013).jpg?updatedAt=1795874366052&tr=w-1400,q-80', title: 'Liga Nusantara #12', category: 'LIGA 3', location: 'PNM Liga Nusantara', description: 'Dokumentasi pertandingan PNM Liga Nusantara.', size: '' },
  { id: 3013, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga3/LIGA%203%20(13%20of%2013).jpg?updatedAt=1795874371887&tr=w-1400,q-80', title: 'Liga Nusantara #13', category: 'LIGA 3', location: 'PNM Liga Nusantara', description: 'Dokumentasi pertandingan PNM Liga Nusantara.', size: '' },


  // ==================== LIGA 4 ====================
   { id: 4001, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/MAIN%20DISPLAY%201.jpg?updatedAt=1795874465510&tr=w-1400,q-80', title: 'Piala Presiden #01', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: 'row-span-2' },
  { id: 4002, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/MAIN%20DISPLAY%202.jpg?updatedAt=1795874460522&tr=w-1400,q-80', title: 'Piala Presiden #02', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4003, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/PERSID%20Jember%2016%20Juni%202026%20by%20MYHOMEsportfoto%20(160%20of%20184).jpg?updatedAt=1795874467109&tr=w-1400,q-80', title: 'Persid Jember #01', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4004, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/PERSID%20Jember%2016%20Juni%202026%20by%20MYHOMEsportfoto%20(166%20of%20184).jpg?updatedAt=1795874455029&tr=w-1400,q-80', title: 'Persid Jember #02', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4005, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/MHPM0309.JPG?updatedAt=1795874468879&tr=w-1400,q-80', title: 'Piala Presiden #03', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4006, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/MHPM0415.JPG?updatedAt=1795874456913&tr=w-1400,q-80', title: 'Piala Presiden #04', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4007, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/MHPM0643.JPG?updatedAt=1795874457821&tr=w-1400,q-80', title: 'Piala Presiden #05', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4008, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/MHPM9084.JPG?updatedAt=1795874460956&tr=w-1400,q-80', title: 'Piala Presiden #06', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: 'row-span-2' },
  { id: 4009, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/MHPM9345.JPG?updatedAt=1795874463196&tr=w-1400,q-80', title: 'Piala Presiden #07', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4010, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/MHPM9579.JPG?updatedAt=1795874468465&tr=w-1400,q-80', title: 'Piala Presiden #08', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4011, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/MHPM9697.JPG?updatedAt=1795874461651&tr=w-1400,q-80', title: 'Piala Presiden #09', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4012, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/SCRL_0172.jpg?updatedAt=1795874466903&tr=w-1400,q-80', title: 'Piala Presiden #10', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4013, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/SCRL_0173.jpg?updatedAt=1795874465591&tr=w-1400,q-80', title: 'Piala Presiden #11', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4014, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/SCRL_0174.jpg?updatedAt=1795874459887&tr=w-1400,q-80', title: 'Piala Presiden #12', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4015, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/SCRL_0175.jpg?updatedAt=1795874459605&tr=w-1400,q-80', title: 'Piala Presiden #13', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: 'row-span-2' },
  { id: 4016, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/SCRL_0176.jpg?updatedAt=1795874463473&tr=w-1400,q-80', title: 'Piala Presiden #14', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4017, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/SCRL_0177.jpg?updatedAt=1795874460769&tr=w-1400,q-80', title: 'Piala Presiden #15', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4018, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/SCRL_0178.jpg?updatedAt=1795874466669&tr=w-1400,q-80', title: 'Piala Presiden #16', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4019, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/SCRL_0179.jpg?updatedAt=1795874456972&tr=w-1400,q-80', title: 'Piala Presiden #17', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  { id: 4020, image: 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/liga4/SCRL_0180.jpg?updatedAt=1795874457706&tr=w-1400,q-80', title: 'Piala Presiden #18', category: 'LIGA 4', location: 'Piala Presiden Liga 4', description: 'Dokumentasi pertandingan Piala Presiden Liga 4.', size: '' },
  // ==================== KOMPETISI LOKAL (placeholder, ganti dengan foto asli) ====================
  { id: 37, image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=85', title: 'Local Cup', category: 'Kompetisi Lokal', location: 'Kompetisi Lokal', description: 'Dokumentasi turnamen dan kompetisi lokal.', size: 'row-span-2' },
  { id: 38, image: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=1200&q=85', title: 'Community Match', category: 'Kompetisi Lokal', location: 'Kompetisi Lokal', description: 'Semangat pertandingan antar komunitas.', size: '' },

  // ==================== MINISOCCER (placeholder, ganti dengan foto asli) ====================
  { id: 39, image: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?auto=format&fit=crop&w=1200&q=85', title: 'Fast Play', category: 'Minisoccer', location: 'Minisoccer', description: 'Aksi cepat dan dinamis di lapangan minisoccer.', size: 'row-span-2' },
  { id: 40, image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=1200&q=85', title: 'Small Field Big Game', category: 'Minisoccer', location: 'Minisoccer', description: 'Intensitas pertandingan di lapangan kecil.', size: '' },

  // ==================== FUTSAL (placeholder, ganti dengan foto asli) ====================
  { id: 41, image: 'https://images.unsplash.com/photo-1592094653962-4d9a3b6e1b9a?auto=format&fit=crop&w=1200&q=85', title: 'Indoor Action', category: 'Futsal', location: 'Futsal', description: 'Momen intens pertandingan futsal indoor.', size: 'row-span-2' },
  { id: 42, image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=85', title: 'Futsal Night', category: 'Futsal', location: 'Futsal', description: 'Atmosfer pertandingan futsal malam hari.', size: '' },

  // ==================== PADEL & TENIS (placeholder, ganti dengan foto asli) ====================
  { id: 43, image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=1200&q=85', title: 'Court Session', category: 'Padel & Tenis', location: 'Padel & Tenis', description: 'Dokumentasi aksi di arena padel dan tenis.', size: 'row-span-2' },
  { id: 44, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=85', title: 'Match Point', category: 'Padel & Tenis', location: 'Padel & Tenis', description: 'Fokus dan ketegangan di titik penentu.', size: '' },

  // ==================== EVENT ====================
  { id: 45, image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=85', title: 'Running Festival', category: 'event', location: 'Sport Event', description: 'Dokumentasi kegiatan olahraga lari.', size: 'row-span-2' },
  { id: 46, image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=85', title: 'Marathon Day', category: 'event', location: 'Marathon Event', description: 'Perjuangan peserta mencapai garis akhir.', size: '' },
  { id: 47, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=85', title: 'Sports Festival', category: 'event', location: 'Sport Event', description: 'Suasana kegiatan dan kompetisi olahraga.', size: '' },
  { id: 48, image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=85', title: 'Cycling Event', category: 'event', location: 'Community Event', description: 'Dokumentasi kegiatan olahraga komunitas.', size: '' },

  // ==================== PORTRAIT ====================
  { id: 49, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85', title: 'Athlete Profile', category: 'portrait', location: 'Sport Portrait', description: 'Potret individu dengan karakter yang kuat.', size: 'row-span-2' },
  { id: 50, image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85', title: 'Personal Portrait', category: 'portrait', location: 'Portrait Session', description: 'Dokumentasi potret personal.', size: '' },
  { id: 51, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85', title: 'The Athlete', category: 'portrait', location: 'Sport Portrait', description: 'Potret dengan pendekatan editorial.', size: '' },
  { id: 52, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85', title: 'Character Study', category: 'portrait', location: 'Portrait Session', description: 'Menampilkan ekspresi dan karakter subjek.', size: '' },
]

/* ---------- Kategori <-> URL ---------- */
const validCategories: Category[] = categories.map((c) => c.value)

const syncCategory = (): void => {
  const q = route.query.category

  activeCategory.value =
    typeof q === 'string' && validCategories.includes(q as Category)
      ? (q as Category)
      : 'all'

  selectedIndex.value = null
}

watch(() => route.query.category, syncCategory, { immediate: true })

const setCategory = (category: Category): void => {
  router.replace({
    query: category === 'all' ? {} : { category },
  })
}

const filteredGallery = computed(() =>
  activeCategory.value === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory.value)
)

/* ---------- Lightbox ---------- */
const selectedImage = computed(() =>
  selectedIndex.value === null
    ? null
    : (filteredGallery.value[selectedIndex.value] ?? null)
)

const openLightbox = (index: number): void => {
  selectedIndex.value = index
}

const closeLightbox = (): void => {
  selectedIndex.value = null
}

const showNext = (): void => {
  if (selectedIndex.value === null) return
  selectedIndex.value = (selectedIndex.value + 1) % filteredGallery.value.length
}

const showPrev = (): void => {
  if (selectedIndex.value === null) return
  const total = filteredGallery.value.length
  selectedIndex.value = (selectedIndex.value - 1 + total) % total
}

const onKeydown = (e: KeyboardEvent): void => {
  if (selectedIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowRight') showNext()
  if (e.key === 'ArrowLeft') showPrev()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <section
    id="gallery"
    class="relative overflow-hidden bg-white pb-20 pt-32 text-black md:pb-28"
  >
    <!-- Subtle grid accent -->
    <div
      class="pointer-events-none absolute inset-0 opacity-[0.04]"
      style="
        background-image: linear-gradient(#000 1px, transparent 1px),
          linear-gradient(90deg, #000 1px, transparent 1px);
        background-size: 64px 64px;
      "
    ></div>

    <div class="container relative mx-auto px-4 md:px-6">
      <!-- Header -->
      <div v-reveal class="mb-12 text-center">
        <button
          type="button"
          class="mb-8 inline-flex items-center gap-2 rounded-full border border-black/20 px-5 py-2.5 font-['Oswald'] text-xs uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:bg-black hover:text-white"
          @click="goToHome"
        >
          <svg
            class="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Home
        </button>

        <div>
          <span
            class="font-['Oswald'] text-sm uppercase tracking-[0.35em] text-gray-500"
          >
            Our Photography
          </span>

          <h2
            class="mt-3 font-['Oswald'] text-5xl font-extrabold uppercase italic tracking-tight md:text-6xl"
          >
            Our Gallery
          </h2>

          <div class="mx-auto mt-5 flex items-center justify-center gap-2">
            <span class="h-1 w-10 bg-black"></span>
            <span class="h-1 w-10 bg-gray-300"></span>
          </div>

          <p class="mx-auto mt-5 max-w-xl font-['Oswald'] text-gray-600">
            Setiap momen memiliki cerita. Lihat berbagai hasil dokumentasi
            olahraga yang telah kami abadikan.
          </p>
        </div>
      </div>

      <!-- Filter -->
      <div v-reveal class="mb-4 flex flex-wrap justify-center gap-2.5">
        <button
          v-for="category in categories"
          :key="category.value"
          type="button"
          :class="[
            'rounded-full border px-5 py-2 font-[Oswald] text-xs uppercase tracking-[0.2em] transition-all duration-300',
            activeCategory === category.value
              ? 'border-black bg-black text-white'
              : 'border-black/15 bg-white text-gray-600 hover:border-black hover:text-black',
          ]"
          @click="setCategory(category.value)"
        >
          {{ category.label }}
        </button>
      </div>

      <p
        class="mb-10 text-center font-['Oswald'] text-xs uppercase tracking-[0.25em] text-gray-500"
      >
        {{ String(filteredGallery.length).padStart(2, '0') }} Photos
      </p>

      <!-- Grid -->
      <TransitionGroup
        name="gallery"
        tag="div"
        class="grid auto-rows-[250px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <div
          v-for="(item, index) in filteredGallery"
          :key="item.id"
          v-reveal
          :class="[
            'gallery-item group relative cursor-pointer overflow-hidden rounded-2xl border border-black/10 bg-gray-100',
            item.size,
          ]"
          :style="{ '--reveal-delay': `${(index % 6) * 80}ms` }"
          role="button"
          tabindex="0"
          :aria-label="`Buka foto ${item.title}`"
          @click="openLightbox(index)"
          @keydown.enter="openLightbox(index)"
        >
          <img
            :src="item.image"
            :alt="item.title"
            loading="lazy"
            class="gallery-image h-full w-full object-cover"
          />

          <!-- Index number -->
          <span
            class="pointer-events-none absolute right-4 top-3 font-['Oswald'] text-5xl font-extrabold text-white/30 transition-colors duration-500 group-hover:text-white/60"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </span>

          <!-- Overlay -->
          <div
            class="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-6 opacity-90 transition-opacity duration-500 group-hover:opacity-100"
          >
            <span
              class="font-['Oswald'] text-xs uppercase tracking-[0.2em] text-gray-300"
            >
              {{ item.location }}
            </span>

            <h3
              class="mt-2 font-['Oswald'] text-2xl font-bold uppercase italic tracking-wide text-white"
            >
              {{ item.title }}
            </h3>

            <div class="mt-3 flex items-center justify-between">
              <span
                class="font-['Oswald'] text-xs uppercase tracking-[0.2em] text-white"
              >
                View Photo
              </span>

              <span
                class="flex h-9 w-9 items-center justify-center rounded-full border border-white/50 text-white transition-colors duration-300 group-hover:bg-white group-hover:text-black"
              >
                <svg
                  class="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 3h6v6m-11 5L21 3M5 7H3v14h14v-2"
                  />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </TransitionGroup>

      <!-- Empty state -->
      <div
        v-if="filteredGallery.length === 0"
        class="py-20 text-center font-['Oswald'] uppercase tracking-[0.2em] text-gray-400"
      >
        No photos available.
      </div>

      <!-- Bottom -->
      <div
        class="mt-16 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-8 md:flex-row"
      >
        <p
          class="font-['Oswald'] text-sm uppercase tracking-widest text-gray-500"
        >
          MyHome Photosports — Professional Sports Photography
        </p>

        <p
          class="font-['Oswald'] text-sm font-bold uppercase tracking-widest text-black"
        >
          Every Picture Tells A Story.
        </p>
      </div>
    </div>

    <!-- Lightbox -->
    <Transition name="lightbox">
      <div
        v-if="selectedImage"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-10"
        @click.self="closeLightbox"
      >
        <!-- Close -->
        <button
          type="button"
          aria-label="Tutup preview"
          class="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 hover:bg-white hover:text-black"
          @click="closeLightbox"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <!-- Prev -->
        <button
          v-if="filteredGallery.length > 1"
          type="button"
          aria-label="Foto sebelumnya"
          class="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 hover:bg-white hover:text-black md:left-6"
          @click="showPrev"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <!-- Next -->
        <button
          v-if="filteredGallery.length > 1"
          type="button"
          aria-label="Foto berikutnya"
          class="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 hover:bg-white hover:text-black md:right-6"
          @click="showNext"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <div class="lightbox-panel flex w-full max-w-5xl flex-col items-center">
          <img
            :src="selectedImage.image"
            :alt="selectedImage.title"
            class="max-h-[75vh] max-w-full rounded-xl object-contain shadow-2xl"
          />

          <div class="mt-6 text-center">
            <span
              class="font-['Oswald'] text-xs uppercase tracking-[0.3em] text-gray-400"
            >
              {{ selectedImage.location }}
              <template v-if="selectedIndex !== null">
                — {{ String(selectedIndex + 1).padStart(2, '0') }} /
                {{ String(filteredGallery.length).padStart(2, '0') }}
              </template>
            </span>

            <h3
              class="mt-2 font-['Oswald'] text-3xl font-extrabold uppercase italic tracking-tight text-white"
            >
              {{ selectedImage.title }}
            </h3>

            <p class="mt-2 font-['Oswald'] text-sm text-gray-400">
              {{ selectedImage.description }}
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </section>
</template>

<style scoped>
/* Scroll reveal */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition:
    opacity 0.9s ease,
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--reveal-delay, 0s);
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Card: reveal + hover digabung */
.gallery-item {
  isolation: isolate;
}

.gallery-item.reveal {
  transition:
    opacity 0.9s ease,
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.5s ease,
    border-color 0.5s ease;
  transition-delay: var(--reveal-delay, 0s), var(--reveal-delay, 0s), 0s, 0s;
}

.gallery-item.reveal.is-visible:hover {
  transform: translateY(-8px);
  border-color: rgb(0 0 0 / 30%);
  box-shadow: 0 20px 40px rgb(0 0 0 / 18%);
  transition-delay: 0s;
}

/* Gambar: warna asli, zoom pelan saat hover */
.gallery-image {
  transform: scale(1.04);
  transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-item:hover .gallery-image {
  transform: scale(1.1);
}

/* Filter transition */
.gallery-enter-active,
.gallery-leave-active {
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

.gallery-enter-from {
  opacity: 0;
  transform: translateY(25px) scale(0.96);
}

.gallery-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

.gallery-leave-active {
  position: absolute;
}

.gallery-move {
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Lightbox */
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.3s ease;
}

.lightbox-enter-active .lightbox-panel,
.lightbox-leave-active .lightbox-panel {
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

.lightbox-enter-from .lightbox-panel,
.lightbox-leave-to .lightbox-panel {
  transform: scale(0.96);
}

@media (prefers-reduced-motion: reduce) {
  .reveal,
  .gallery-item,
  .gallery-image,
  .gallery-enter-active,
  .gallery-leave-active,
  .gallery-move,
  .lightbox-enter-active,
  .lightbox-leave-active,
  .lightbox-panel {
    transition: none !important;
    animation: none !important;
    transform: none !important;
  }

  .reveal {
    opacity: 1;
  }
}
</style>